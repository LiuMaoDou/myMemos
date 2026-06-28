import { App, DropdownComponent, PluginSettingTab, Setting } from 'obsidian';
import type MemosPlugin from './index';
import memoService from './services/memoService';
import { t } from './translations/helper';
import { getDailyNotePath } from './helpers/utils';

export interface MemosSettings {
  StartDate: string;
  InsertAfter: string;
  UserName: string;
  ProcessEntriesBelow: string;
  Language: string;
  SaveMemoButtonLabel: string;
  SaveMemoButtonIcon: string;
  ShareFooterStart: string;
  ShareFooterEnd: string;
  UseDailyOrPeriodic: string;
  DefaultPrefix: string;
  InsertDateFormat: string;
  DefaultEditorLocation: string;
  UseButtonToShowEditor: boolean;
  FocusOnEditor: boolean;
  OpenDailyMemosWithMemos: boolean;
  HideDoneTasks: boolean;
  OpenMemosAutomatically: boolean;
  // EditorMaxHeight: string;
  ShowTime: boolean;
  ShowDate: boolean;
  AddBlankLineWhenDate: boolean;
  AutoSaveWhenOnMobile: boolean;
  DeleteFileName: string;
  QueryFileName: string;
  UseVaultTags: boolean;
  DefaultLightBackgroundImage: string;
  DefaultDarkBackgroundImage: string;
  DefaultMemoComposition: string;
  ShowTaskLabel: boolean;
  CommentOnMemos: boolean;
  CommentsInOriginalNotes: boolean;
  FetchMemosMark: string;
  FetchMemosFromNote: boolean;
  ShowCommentOnMemos: boolean;
  ShowLeftSideBar: boolean;
}

export const DEFAULT_SETTINGS: MemosSettings = {
  StartDate: 'Sunday',
  InsertAfter: '# Journal',
  UserName: 'MEMO 😉',
  ProcessEntriesBelow: '',
  Language: 'en',
  SaveMemoButtonLabel: 'NOTEIT',
  SaveMemoButtonIcon: '✍️',
  ShareFooterStart: '{MemosNum} Memos {UsedDay} Day',
  ShareFooterEnd: '✍️ by {UserName}',
  DefaultPrefix: 'List',
  UseDailyOrPeriodic: 'Daily',
  InsertDateFormat: 'Tasks',
  DefaultEditorLocation: 'Top',
  UseButtonToShowEditor: false,
  FocusOnEditor: true,
  OpenDailyMemosWithMemos: true,
  HideDoneTasks: false,
  ShowTaskLabel: false,
  OpenMemosAutomatically: false,
  // EditorMaxHeight: '250',
  ShowTime: true,
  ShowDate: true,
  AddBlankLineWhenDate: false,
  AutoSaveWhenOnMobile: false,
  DeleteFileName: 'delete',
  QueryFileName: 'query',
  UseVaultTags: false,
  DefaultLightBackgroundImage: '',
  DefaultDarkBackgroundImage: '',
  DefaultMemoComposition: '{TIME} {CONTENT}',
  CommentOnMemos: false,
  CommentsInOriginalNotes: false,
  FetchMemosMark: '#memo',
  FetchMemosFromNote: false,
  ShowCommentOnMemos: false,
  ShowLeftSideBar: false,
};

export class MemosSettingTab extends PluginSettingTab {
  plugin: MemosPlugin;
  //eslint-disable-next-line
  private applyDebounceTimer: number = 0;

  constructor(app: App, plugin: MemosPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  applySettingsUpdate() {
    clearTimeout(this.applyDebounceTimer);
    const plugin = this.plugin;
    this.applyDebounceTimer = window.setTimeout(() => {
      plugin.saveSettings();
    }, 100);
    memoService.updateTagsState();
  }

  async changeFileName(originalFileName: string, fileName: string) {
    const filePath = getDailyNotePath();
    const absolutePath = filePath + '/' + originalFileName + '.md';
    const newFilePath = filePath + '/' + fileName + '.md';
    const getFile = this.app.vault.getAbstractFileByPath(absolutePath);
    // const deleteFile = this.app.metadataCache.getFirstLinkpathDest('', absolutePath);
    await this.app.fileManager.renameFile(getFile, newFilePath);
  }

  //eslint-disable-next-line
  async hide() {}

  async display() {
    await this.plugin.loadSettings();

    const { containerEl } = this;
    this.containerEl.empty();

    const addSection = (name: keyof typeof import('./translations/locale/en').default) => {
      this.containerEl.createEl('h1', { text: t(name) });
    };

    addSection('Basic Capture');
    new Setting(containerEl)
      .setName(t('User name in Memos'))
      .setDesc(t('This name appears in the myMemos header and shared memo images.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.UserName)
          .setValue(this.plugin.settings.UserName)
          .onChange(async (value) => {
            this.plugin.settings.UserName = value;
            this.applySettingsUpdate();
          }),
      );

    new Setting(containerEl)
      .setName(t('Insert after heading'))
      .setDesc(t('New memos will be inserted below this heading in your daily note.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.InsertAfter)
          .setValue(this.plugin.settings.InsertAfter)
          .onChange(async (value) => {
            this.plugin.settings.InsertAfter = value;
            this.applySettingsUpdate();
          }),
      );

    new Setting(containerEl)
      .setName(t('Process Memos below'))
      .setDesc(t('Only memo entries below this heading are shown in myMemos. Leave it empty to process the full note.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.ProcessEntriesBelow)
          .setValue(this.plugin.settings.ProcessEntriesBelow)
          .onChange(async (value) => {
            this.plugin.settings.ProcessEntriesBelow = value;
            this.applySettingsUpdate();
          }),
      );

    new Setting(containerEl)
      .setName(t('Default Memo Composition'))
      .setDesc(t('Controls how a saved memo line is written. Use {TIME} for HH:mm and {CONTENT} for the memo text.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.DefaultMemoComposition)
          .setValue(this.plugin.settings.DefaultMemoComposition)
          .onChange(async (value) => {
            this.plugin.settings.DefaultMemoComposition = value;
            this.applySettingsUpdate();
          }),
      );

    new Setting(containerEl)
      .setName(t('Save Memo button label'))
      .setDesc(t('Text shown on the button that saves a memo.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.SaveMemoButtonLabel)
          .setValue(this.plugin.settings.SaveMemoButtonLabel)
          .onChange(async (value) => {
            this.plugin.settings.SaveMemoButtonLabel = value;
            this.applySettingsUpdate();
          }),
      );

    new Setting(containerEl)
      .setName(t('Save Memo button icon'))
      .setDesc(t('Icon shown next to the save memo button label.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.SaveMemoButtonIcon)
          .setValue(this.plugin.settings.SaveMemoButtonIcon)
          .onChange(async (value) => {
            this.plugin.settings.SaveMemoButtonIcon = value;
            this.applySettingsUpdate();
          }),
      );

    new Setting(containerEl)
      .setName(t('Default prefix'))
      .setDesc(t('Choose whether new memos are saved as list items or task items by default.'))
      .addDropdown(async (dropdown: DropdownComponent) => {
        dropdown.addOption('List', t('List'));
        dropdown.addOption('Task', t('Task'));
        dropdown.setValue(this.plugin.settings.DefaultPrefix).onChange(async (value) => {
          this.plugin.settings.DefaultPrefix = value;
          this.applySettingsUpdate();
        });
      });

    new Setting(containerEl)
      .setName(t('Default insert date format'))
      .setDesc(t('Choose the date link format inserted when using @ in the memo editor.'))
      .addDropdown(async (dropdown: DropdownComponent) => {
        dropdown.addOption('Tasks', 'Tasks');
        dropdown.addOption('Dataview', 'Dataview');
        dropdown.setValue(this.plugin.settings.InsertDateFormat).onChange(async (value) => {
          this.plugin.settings.InsertDateFormat = value;
          this.applySettingsUpdate();
        });
      });

    addSection('Display and Behavior');
    new Setting(containerEl)
      .setName(t('Focus on editor when open memos'))
      .setDesc(t('Automatically focus the memo editor when the myMemos view opens.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.FocusOnEditor).onChange(async (value) => {
          this.plugin.settings.FocusOnEditor = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Open Memos when obsidian opens'))
      .setDesc(t('Open the myMemos view automatically after Obsidian starts.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.OpenMemosAutomatically).onChange(async (value) => {
          this.plugin.settings.OpenMemosAutomatically = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Open daily memos with open memos'))
      .setDesc(t('Open the daily memo context when opening the main myMemos view.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.OpenDailyMemosWithMemos).onChange(async (value) => {
          this.plugin.settings.OpenDailyMemosWithMemos = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Show Time When Copy Results'))
      .setDesc(t('Include memo times when copying memo results.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.ShowTime).onChange(async (value) => {
          this.plugin.settings.ShowTime = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Show Date When Copy Results'))
      .setDesc(t('Include daily note dates when copying memo results.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.ShowDate).onChange(async (value) => {
          this.plugin.settings.ShowDate = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Add Blank Line Between Different Date'))
      .setDesc(t('Add a blank line between different dates when copied results include dates.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.AddBlankLineWhenDate).onChange(async (value) => {
          this.plugin.settings.AddBlankLineWhenDate = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Hide done tasks in Memo list'))
      .setDesc(t('Hide completed task memos from the memo list.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.HideDoneTasks).onChange(async (value) => {
          this.plugin.settings.HideDoneTasks = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Show Tasks Label'))
      .setDesc(t('Show a task label next to memo time text for task memos.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.ShowTaskLabel).onChange(async (value) => {
          this.plugin.settings.ShowTaskLabel = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Always Show Leaf Sidebar on PC'))
      .setDesc(t('Keep the myMemos left sidebar visible on desktop even in narrow panes.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.ShowLeftSideBar).onChange(async (value) => {
          this.plugin.settings.ShowLeftSideBar = value;
          this.applySettingsUpdate();
        }),
      );

    addSection('Storage and Files');
    new Setting(containerEl)
      .setName(t('File Name of Recycle Bin'))
      .setDesc(t('File name used to store deleted memos, without the .md extension.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.DeleteFileName)
          .setValue(this.plugin.settings.DeleteFileName)
          .onChange(async (value) => {
            await this.changeFileName(this.plugin.settings.DeleteFileName, value);
            this.plugin.settings.DeleteFileName = value;

            this.applySettingsUpdate();
          }),
      );

    new Setting(containerEl)
      .setName(t('File Name of Query File'))
      .setDesc(t('File name used to store memo queries, without the .md extension.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.QueryFileName)
          .setValue(this.plugin.settings.QueryFileName)
          .onChange(async (value) => {
            await this.changeFileName(this.plugin.settings.QueryFileName, value);
            this.plugin.settings.QueryFileName = value;

            this.applySettingsUpdate();
          }),
      );

    new Setting(containerEl)
      .setName(t("Use Which Plugin's Default Configuration"))
      .setDesc(t('Choose whether myMemos reads Daily Notes or Periodic Notes settings for daily file paths.'))
      .addDropdown(async (dropdown: DropdownComponent) => {
        dropdown.addOption('Daily', t('Daily'));
        dropdown.addOption('Periodic', 'Periodic');
        dropdown.setValue(this.plugin.settings.UseDailyOrPeriodic).onChange(async (value) => {
          this.plugin.settings.UseDailyOrPeriodic = value;
          this.applySettingsUpdate();
        });
      });

    new Setting(containerEl)
      .setName(t('Allow Memos to Fetch Memo from Notes'))
      .setDesc(t('Also collect memos from normal notes that match the fetch query.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.FetchMemosFromNote).onChange(async (value) => {
          this.plugin.settings.FetchMemosFromNote = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Fetch Memos From Particular Notes'))
      .setDesc(
        t('Dataview query used to find non-daily notes whose memo entries should appear in myMemos.'),
      )
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.FetchMemosMark)
          .setValue(this.plugin.settings.FetchMemosMark)
          .onChange(async (value) => {
            this.plugin.settings.FetchMemosMark = value;
            if (value === '') {
              this.plugin.settings.FetchMemosMark = DEFAULT_SETTINGS.FetchMemosMark;
            }
            this.applySettingsUpdate();
          }),
      );

    addSection('Advanced');
    new Setting(containerEl)
      .setName(t('Use Tags In Vault'))
      .setDesc(t('Use all vault tags for suggestions instead of only tags found in memos.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.UseVaultTags).onChange(async (value) => {
          this.plugin.settings.UseVaultTags = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Allow Comments On Memos'))
      .setDesc(t('Enable comment actions on memo cards.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.CommentOnMemos).onChange(async (value) => {
          this.plugin.settings.CommentOnMemos = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Always Show Memo Comments'))
      .setDesc(t('Show memo comments directly on memo cards instead of hiding them behind the comment action.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.ShowCommentOnMemos).onChange(async (value) => {
          this.plugin.settings.ShowCommentOnMemos = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Comments In Original DailyNotes/Notes'))
      .setDesc(t('Store comments in the original daily note or source note. Requires Dataview 0.5.9 or later.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.CommentsInOriginalNotes).onChange(async (value) => {
          this.plugin.settings.CommentsInOriginalNotes = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Background Image in Light Theme'))
      .setDesc(t('Vault path for the shared-image background used in light theme.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.DefaultLightBackgroundImage)
          .setValue(this.plugin.settings.DefaultLightBackgroundImage)
          .onChange(async (value) => {
            this.plugin.settings.DefaultLightBackgroundImage = value;
            this.applySettingsUpdate();
          }),
      );

    new Setting(containerEl)
      .setName(t('Background Image in Dark Theme'))
      .setDesc(t('Vault path for the shared-image background used in dark theme.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.DefaultDarkBackgroundImage)
          .setValue(this.plugin.settings.DefaultDarkBackgroundImage)
          .onChange(async (value) => {
            this.plugin.settings.DefaultDarkBackgroundImage = value;
            this.applySettingsUpdate();
          }),
      );

    addSection('Mobile');
    new Setting(containerEl)
      .setName(t('Default editor position on mobile'))
      .setDesc(t('Choose whether the memo editor appears at the top or bottom on mobile.'))
      .addDropdown(async (dropdown: DropdownComponent) => {
        dropdown.addOption('Top', t('Top'));
        dropdown.addOption('Bottom', t('Bottom'));
        dropdown.setValue(this.plugin.settings.DefaultEditorLocation).onChange(async (value) => {
          this.plugin.settings.DefaultEditorLocation = value;
          this.applySettingsUpdate();
        });
      });

    new Setting(containerEl)
      .setName(t('Use button to show editor on mobile'))
      .setDesc(t('Show a floating button to open the editor when the mobile editor is placed at the bottom.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.UseButtonToShowEditor).onChange(async (value) => {
          this.plugin.settings.UseButtonToShowEditor = value;
          this.applySettingsUpdate();
        }),
      );

    new Setting(containerEl)
      .setName(t('Save Shared Image To Folder For Mobile'))
      .setDesc(t('Save generated shared memo images to a vault folder on mobile.'))
      .addToggle((toggle) =>
        toggle.setValue(this.plugin.settings.AutoSaveWhenOnMobile).onChange(async (value) => {
          this.plugin.settings.AutoSaveWhenOnMobile = value;
          this.applySettingsUpdate();
        }),
      );

    addSection('Sharing');
    new Setting(containerEl)
      .setName(t('Share Memos Image Footer Start'))
      .setDesc(t('Left footer template for shared memo images. Supports {MemosNum} and {UsedDay}.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.ShareFooterStart)
          .setValue(this.plugin.settings.ShareFooterStart)
          .onChange(async (value) => {
            this.plugin.settings.ShareFooterStart = value;
            this.applySettingsUpdate();
          }),
      );

    new Setting(containerEl)
      .setName(t('Share Memos Image Footer End'))
      .setDesc(t('Right footer template for shared memo images. Supports {UserName}.'))
      .addText((text) =>
        text
          .setPlaceholder(DEFAULT_SETTINGS.ShareFooterEnd)
          .setValue(this.plugin.settings.ShareFooterEnd)
          .onChange(async (value) => {
            this.plugin.settings.ShareFooterEnd = value;
            this.applySettingsUpdate();
          }),
      );
  }
}
