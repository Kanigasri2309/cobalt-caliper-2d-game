/**
 * COBALT CALIPER - Persistent Save & Settings Storage
 * Stores level unlocks, high scores, star ratings, and audio settings in localStorage.
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "cobalt_caliper_save_v1";

  function createDefaultSave() {
    return {
      unlockedLevel: 1,
      completed: { 1: false, 2: false, 3: false, 4: false, 5: false },
      highScores: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      stars: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      settings: {
        musicVolume: 0.7,
        sfxVolume: 0.85,
        muted: false,
      },
    };
  }

  function loadSave() {
    const def = createDefaultSave();
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        unlockedLevel: Math.min(5, Math.max(1, Number(parsed.unlockedLevel) || 1)),
        completed: Object.assign(def.completed, parsed.completed || {}),
        highScores: Object.assign(def.highScores, parsed.highScores || {}),
        stars: Object.assign(def.stars, parsed.stars || {}),
        settings: Object.assign(def.settings, parsed.settings || {}),
      };
    } catch (_err) {
      return def;
    }
  }

  function writeSave(data) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (_err) {
      // Ignore storage quota / privacy mode errors gracefully
    }
  }

  const StorageManager = {
    data: loadSave(),

    get() {
      return this.data;
    },

    save() {
      writeSave(this.data);
    },

    recordLevelWin(levelId, score, starCount) {
      let unlockedNew = false;
      this.data.completed[levelId] = true;
      if (score > (this.data.highScores[levelId] || 0)) {
        this.data.highScores[levelId] = score;
      }
      if (starCount > (this.data.stars[levelId] || 0)) {
        this.data.stars[levelId] = starCount;
      }
      if (levelId < 5 && this.data.unlockedLevel < levelId + 1) {
        this.data.unlockedLevel = levelId + 1;
        unlockedNew = true;
      }
      this.save();
      return unlockedNew;
    },

    getTotalCampaignScore() {
      return [1, 2, 3, 4, 5].reduce((acc, id) => acc + (this.data.highScores[id] || 0), 0);
    },

    getClearedCount() {
      return [1, 2, 3, 4, 5].filter((id) => Boolean(this.data.completed[id])).length;
    },

    updateSettings(partial) {
      Object.assign(this.data.settings, partial);
      this.save();
    },

    resetProgress() {
      const preservedSettings = Object.assign({}, this.data.settings);
      this.data = createDefaultSave();
      this.data.settings = preservedSettings;
      this.save();
      return this.data;
    },
  };

  global.CobaltStorage = StorageManager;
})(window);
