import { create } from 'zustand';
import { AppState, SubCategory } from '@/types';
import { storage } from '@/lib/storage';
import { seedData } from '@/lib/seedData';

interface AppStore extends AppState {
  // Actions
  updateSubCategory: (categoryId: string, subCategoryId: string, updates: Partial<SubCategory>) => void;
  addUrl: (categoryId: string, subCategoryId: string, url: string) => void;
  removeUrl: (categoryId: string, subCategoryId: string, urlIndex: number) => void;
  togglePurchased: (categoryId: string, subCategoryId: string) => void;
  toggleOnHold: (categoryId: string, subCategoryId: string) => void;
  updateMemo: (categoryId: string, subCategoryId: string, memo: string) => void;
  addTag: (categoryId: string, subCategoryId: string, tag: string) => void;
  removeTag: (categoryId: string, subCategoryId: string, tagIndex: number) => void;
  resetToSeed: () => void;
  importData: (data: AppState) => void;
  exportData: () => string;
}

export const useAppStore = create<AppStore>((set) => {
  // Initialize with seed data if no data exists
  const loadInitialData = (): AppState => {
    // Only load from localStorage on client side
    if (typeof window === 'undefined') {
      return seedData;
    }
    
    const savedData = storage.load();
    if (savedData) {
      return savedData;
    }
    
    // Save seed data to localStorage
    storage.save(seedData);
    return seedData;
  };

  const initialState = loadInitialData();

  return {
    ...initialState,

    updateSubCategory: (categoryId: string, subCategoryId: string, updates: Partial<SubCategory>) => {
      set((state) => {
        const newCategories = state.categories.map(category => {
          if (category.id === categoryId) {
            return {
              ...category,
              subCategories: category.subCategories.map(subCategory => {
                if (subCategory.id === subCategoryId) {
                  return { ...subCategory, ...updates };
                }
                return subCategory;
              })
            };
          }
          return category;
        });

        const newState = {
          ...state,
          categories: newCategories,
          updatedAt: new Date().toISOString()
        };

        storage.save(newState);
        return newState;
      });
    },

    addUrl: (categoryId: string, subCategoryId: string, url: string) => {
      set((state) => {
        const newCategories = state.categories.map(category => {
          if (category.id === categoryId) {
            return {
              ...category,
              subCategories: category.subCategories.map(subCategory => {
                if (subCategory.id === subCategoryId) {
                  return {
                    ...subCategory,
                    urls: [...subCategory.urls, url]
                  };
                }
                return subCategory;
              })
            };
          }
          return category;
        });

        const newState = {
          ...state,
          categories: newCategories,
          updatedAt: new Date().toISOString()
        };

        storage.save(newState);
        return newState;
      });
    },

    removeUrl: (categoryId: string, subCategoryId: string, urlIndex: number) => {
      set((state) => {
        const newCategories = state.categories.map(category => {
          if (category.id === categoryId) {
            return {
              ...category,
              subCategories: category.subCategories.map(subCategory => {
                if (subCategory.id === subCategoryId) {
                  return {
                    ...subCategory,
                    urls: subCategory.urls.filter((_, index) => index !== urlIndex)
                  };
                }
                return subCategory;
              })
            };
          }
          return category;
        });

        const newState = {
          ...state,
          categories: newCategories,
          updatedAt: new Date().toISOString()
        };

        storage.save(newState);
        return newState;
      });
    },

    togglePurchased: (categoryId: string, subCategoryId: string) => {
      set((state) => {
        const newCategories = state.categories.map(category => {
          if (category.id === categoryId) {
            return {
              ...category,
              subCategories: category.subCategories.map(subCategory => {
                if (subCategory.id === subCategoryId) {
                  return {
                    ...subCategory,
                    purchased: !subCategory.purchased
                  };
                }
                return subCategory;
              })
            };
          }
          return category;
        });

        const newState = {
          ...state,
          categories: newCategories,
          updatedAt: new Date().toISOString()
        };

        storage.save(newState);
        return newState;
      });
    },

    toggleOnHold: (categoryId: string, subCategoryId: string) => {
      set((state) => {
        const newCategories = state.categories.map(category => {
          if (category.id === categoryId) {
            return {
              ...category,
              subCategories: category.subCategories.map(subCategory => {
                if (subCategory.id === subCategoryId) {
                  return {
                    ...subCategory,
                    onHold: !subCategory.onHold
                  };
                }
                return subCategory;
              })
            };
          }
          return category;
        });

        const newState = {
          ...state,
          categories: newCategories,
          updatedAt: new Date().toISOString()
        };

        storage.save(newState);
        return newState;
      });
    },

    updateMemo: (categoryId: string, subCategoryId: string, memo: string) => {
      set((state) => {
        const newCategories = state.categories.map(category => {
          if (category.id === categoryId) {
            return {
              ...category,
              subCategories: category.subCategories.map(subCategory => {
                if (subCategory.id === subCategoryId) {
                  return {
                    ...subCategory,
                    memo
                  };
                }
                return subCategory;
              })
            };
          }
          return category;
        });

        const newState = {
          ...state,
          categories: newCategories,
          updatedAt: new Date().toISOString()
        };

        storage.save(newState);
        return newState;
      });
    },

    addTag: (categoryId: string, subCategoryId: string, tag: string) => {
      set((state) => {
        const newCategories = state.categories.map(category => {
          if (category.id === categoryId) {
            return {
              ...category,
              subCategories: category.subCategories.map(subCategory => {
                if (subCategory.id === subCategoryId) {
                  const currentTags = subCategory.tags || [];
                  if (!currentTags.includes(tag)) {
                    return {
                      ...subCategory,
                      tags: [...currentTags, tag]
                    };
                  }
                  return subCategory;
                }
                return subCategory;
              })
            };
          }
          return category;
        });

        const newState = {
          ...state,
          categories: newCategories,
          updatedAt: new Date().toISOString()
        };

        storage.save(newState);
        return newState;
      });
    },

    removeTag: (categoryId: string, subCategoryId: string, tagIndex: number) => {
      set((state) => {
        const newCategories = state.categories.map(category => {
          if (category.id === categoryId) {
            return {
              ...category,
              subCategories: category.subCategories.map(subCategory => {
                if (subCategory.id === subCategoryId) {
                  const currentTags = subCategory.tags || [];
                  return {
                    ...subCategory,
                    tags: currentTags.filter((_, index) => index !== tagIndex)
                  };
                }
                return subCategory;
              })
            };
          }
          return category;
        });

        const newState = {
          ...state,
          categories: newCategories,
          updatedAt: new Date().toISOString()
        };

        storage.save(newState);
        return newState;
      });
    },

    resetToSeed: () => {
      storage.save(seedData);
      set(seedData);
    },

    importData: (data: AppState) => {
      storage.save(data);
      set(data);
    },

    exportData: () => {
      return storage.export();
    }
  };
});
