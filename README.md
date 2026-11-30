# March examples

The example code of the [March](https://github.com/marchjs-com/march) showcase, one folder per page. MarchIDE opens
these files: each page has real-life examples, a `<Name>Lab.tsx` that uses every feature of the component, and
`<Name>Lab.test.tsx`, the Lab's tests.

```
components/<page>/<File>.tsx      e.g. components/button/ButtonLab.tsx
components/<page>/ide.json        the page's MarchIDE: its layout, description and files
projects/<name>/…                 a multi-file March Project, opened with layout: "project"
ide.json                          every page's and project's ide.json in one file (node tools/bundle.mjs writes it)
```

The showcase reads them pinned to a commit (`cdn.jsdelivr.net/gh/marchjs-com/examples@<sha>/…`), so a March release
always shows the examples written for it. It loads the root `ide.json` once, in the background, when the site opens.
After changing a page's `ide.json`, run `node tools/bundle.mjs` (`--check` fails when the root file is out of date).

## Projects (7)

Multi-file March Projects: a whole site in a folder, with `march.project.json` (name, title, entry, the blocks and
features it uses), a `README.md`, `src/main.tsx` (the entry, whose default export is the app), its parts, data files
and styles. MarchIDE opens them with `layout: "project"`; the root `ide.json` keys them `projects/<name>`. The seven
`landing-*` projects are the sample landing sites of marchjs.com › Örnek uygulamalar, made standalone.

| Project | Title | Files |
| --- | --- | --- |
| [landing-product](projects/landing-product) | Ürün tanıtım sayfası | march.project.json, README.md, src/main.tsx, src/data/demo-kit.tsx, src/data/faq.ts, src/data/features.ts, src/data/footer.ts, src/data/pricing.ts, src/data/stats.ts, src/data/story.tsx, src/data/testimonials.ts, src/more.tsx, src/styles.css, ide.json |
| [landing-portfolio](projects/landing-portfolio) | Kişisel portfolyo | march.project.json, README.md, src/main.tsx, src/data/about.ts, src/data/details.tsx, src/data/projects.tsx, src/detail.tsx, src/more.tsx, src/styles.css, ide.json |
| [landing-slides](projects/landing-slides) | Sunum | march.project.json, README.md, src/main.tsx, src/data/demo-kit.tsx, src/data/slides.tsx, src/styles.css, ide.json |
| [landing-redesign](projects/landing-redesign) | Yeniden tasarım | march.project.json, README.md, src/main.tsx, src/data/demo-kit.tsx, src/data/footer.ts, src/data/posts.ts, src/screens.tsx, src/styles.css, ide.json |
| [landing-honest](projects/landing-honest) | Herkes için değil | march.project.json, README.md, src/main.tsx, src/data/compare.ts, src/data/footer.ts, src/data/not-for-you.ts, src/styles.css, ide.json |
| [landing-live](projects/landing-live) | Canlı duvar | march.project.json, README.md, src/main.tsx, src/data/activity.ts, src/data/footer.ts, src/styles.css, ide.json |
| [landing-story](projects/landing-story) | Kendi hikâyeni seç | march.project.json, README.md, src/main.tsx, src/data/footer.ts, src/data/saturday.tsx, src/styles.css, ide.json |

## Pages (226)

| Page | Files |
| --- | --- |
| [accordion](components/accordion) | Recipe.tsx, HelpCenter.tsx, AccordionLab.tsx, AccordionLab.test.tsx |
| [activity-bar](components/activity-bar) | SeasonBar.tsx, EditorShell.tsx, ActivityBarLab.tsx, ActivityBarLab.test.tsx |
| [alert](components/alert) | MoodAlert.tsx, CookieNotice.tsx, AlertLab.tsx, AlertLab.test.tsx |
| [altimeter](components/altimeter) | BalloonRide.tsx, FlightPanel.tsx, AltimeterLab.tsx, AltimeterLab.test.tsx |
| [analog-clock](components/analog-clock) | WorldClocks.tsx, MeetingRoom.tsx, AnalogClockLab.tsx, AnalogClockLab.test.tsx |
| [app-shell](components/app-shell) | NightReader.tsx, AdminApp.tsx, AppShellLab.tsx, AppShellLab.test.tsx |
| [app-ui](components/app-ui) | HaikuStudio.tsx, QueryConsole.tsx, AppUILab.tsx, AppUILab.test.tsx |
| [attitude-indicator](components/attitude-indicator) | PaperPlane.tsx, DroneTelemetry.tsx, AttitudeIndicatorLab.tsx, AttitudeIndicatorLab.test.tsx |
| [audio-reactive](components/audio-reactive) | DancingEmoji.tsx, SpeakerRing.tsx, AudioReactiveLab.tsx, AudioReactiveLab.test.tsx |
| [avatar](components/avatar) | TeamRoll.tsx, CommentHeader.tsx, AvatarLab.tsx, AvatarLab.test.tsx |
| [avatar-group](components/avatar-group) | PartyGuests.tsx, DocViewers.tsx, AvatarGroupLab.tsx, AvatarGroupLab.test.tsx |
| [badge](components/badge) | MoodTags.tsx, InboxNav.tsx, BadgeLab.tsx, BadgeLab.test.tsx |
| [bar-chart](components/bar-chart) | FruitVote.tsx, StoreSales.tsx, BarChartLab.tsx, BarChartLab.test.tsx |
| [bar-list](components/bar-list) | EmojiPoll.tsx, TopPages.tsx, BarListLab.tsx, BarListLab.test.tsx |
| [battery-gauge](components/battery-gauge) | PhoneCharge.tsx, DeviceFleet.tsx, BatteryGaugeLab.tsx, BatteryGaugeLab.test.tsx |
| [before-after](components/before-after) | MondayMorning.tsx, PhotoFilter.tsx, BeforeAfterLab.tsx, BeforeAfterLab.test.tsx |
| [bottom-nav](components/bottom-nav) | MoodBar.tsx, SocialTabs.tsx, BottomNavLab.tsx, BottomNavLab.test.tsx |
| [bottom-right-controls](components/bottom-right-controls) | HelpBubble.tsx, FeedbackCorner.tsx, BottomRightControlsLab.tsx, BottomRightControlsLab.test.tsx |
| [box-plot](components/box-plot) | PetNaps.tsx, ApiLatency.tsx, BoxPlotLab.tsx, BoxPlotLab.test.tsx |
| [branching-story](components/branching-story) | MysteryDoor.tsx, CoffeeQuiz.tsx, BranchingStoryLab.tsx, BranchingStoryLab.test.tsx |
| [breadcrumbs](components/breadcrumbs) | TreasureTrail.tsx, DriveBrowser.tsx, BreadcrumbsLab.tsx, BreadcrumbsLab.test.tsx |
| [bullet-chart](components/bullet-chart) | HabitTracker.tsx, SalesTeam.tsx, BulletChartLab.tsx, BulletChartLab.test.tsx |
| [button](components/button) | MoodPicker.tsx, SaveBar.tsx, ButtonLab.tsx, ButtonLab.test.tsx |
| [button-group](components/button-group) | FontSizer.tsx, FileToolbar.tsx, ButtonGroupLab.tsx, ButtonGroupLab.test.tsx |
| [calendar](components/calendar) | Holidays.tsx, Booking.tsx, CalendarLab.tsx, CalendarLab.test.tsx |
| [candlestick-chart](components/candlestick-chart) | MoodCandles.tsx, CoinWatch.tsx, CandlestickChartLab.tsx, CandlestickChartLab.test.tsx |
| [card](components/card) | FlipQuote.tsx, PlanCard.tsx, CardLab.tsx, CardLab.test.tsx |
| [carousel](components/carousel) | EmojiReel.tsx, ProductShelf.tsx, CarouselLab.tsx, CarouselLab.test.tsx |
| [chat-bubble](components/chat-bubble) | RobotChat.tsx, GroupChat.tsx, ChatBubbleLab.tsx, ChatBubbleLab.test.tsx |
| [chat-composer](components/chat-composer) | EmojiMirror.tsx, TeamMessage.tsx, ChatComposerLab.tsx, ChatComposerLab.test.tsx |
| [chat-thread](components/chat-thread) | RobotChat.tsx, SupportChat.tsx, ChatThreadLab.tsx, ChatThreadLab.test.tsx |
| [check-mark](components/check-mark) | PackingList.tsx, PlanCompare.tsx, CheckMarkLab.tsx, CheckMarkLab.test.tsx |
| [checkbox](components/checkbox) | PackingList.tsx, NotificationSettings.tsx, CheckboxLab.tsx, CheckboxLab.test.tsx |
| [checkbox-group](components/checkbox-group) | PizzaBuilder.tsx, NotificationSettings.tsx, CheckboxGroupLab.tsx, CheckboxGroupLab.test.tsx |
| [chevron](components/chevron) | GiftBox.tsx, FaqList.tsx, ChevronLab.tsx, ChevronLab.test.tsx |
| [chip](components/chip) | PizzaBuilder.tsx, IssueFilters.tsx, ChipLab.tsx, ChipLab.test.tsx |
| [choice-picker](components/choice-picker) | CoffeeSize.tsx, DeliveryStep.tsx, ChoicePickerLab.tsx, ChoicePickerLab.test.tsx |
| [choice-variants](components/choice-variants) | GymDays.tsx, PlanPicker.tsx, ChoiceVariantsLab.tsx, ChoiceVariantsLab.test.tsx |
| [chord-chart](components/chord-chart) | FriendChat.tsx, TeamHandoffs.tsx, ChordChartLab.tsx, ChordChartLab.test.tsx |
| [choropleth-map](components/choropleth-map) | CoffeeMap.tsx, SalesByProvince.tsx, ChoroplethMapLab.tsx, ChoroplethMapLab.test.tsx |
| [clamp-text](components/clamp-text) | SpoilerReview.tsx, ReviewList.tsx, ClampTextLab.tsx, ClampTextLab.test.tsx |
| [code-view](components/code-view) | TypingCode.tsx, ApiSnippet.tsx, CodeViewLab.tsx, CodeViewLab.test.tsx |
| [color](components/color) | MoodRing.tsx, BrandColorSettings.tsx, ColorPickerLab.tsx, ColorPickerLab.test.tsx |
| [color-input](components/color-input) | GradientMixer.tsx, StoreTheme.tsx, ColorInputLab.tsx, ColorInputLab.test.tsx |
| [combobox](components/combobox) | WorldClock.tsx, ShippingAddress.tsx, ComboboxLab.tsx, ComboboxLab.test.tsx |
| [command-palette](components/command-palette) | MoodPalette.tsx, NotesToolbar.tsx, CommandPaletteLab.tsx, CommandPaletteLab.test.tsx |
| [compass](components/compass) | TreasureHunt.tsx, WindStation.tsx, CompassLab.tsx, CompassLab.test.tsx |
| [consent-banner](components/consent-banner) | CookieJar.tsx, VideoEmbed.tsx, ConsentBannerLab.tsx, ConsentBannerLab.test.tsx |
| [context-menu](components/context-menu) | ColorSwatches.tsx, ChatMessages.tsx, ContextMenuLab.tsx, ContextMenuLab.test.tsx |
| [copy-button](components/copy-button) | ColorTokens.tsx, ApiKeys.tsx, CopyButtonLab.tsx, CopyButtonLab.test.tsx |
| [corner-mark](components/corner-mark) | StickerTile.tsx, TeamAvatars.tsx, CornerMarkLab.tsx, CornerMarkLab.test.tsx |
| [count-roll](components/count-roll) | Scoreboard.tsx, FollowerCount.tsx, CountRollLab.tsx, CountRollLab.test.tsx |
| [counter](components/counter) | StepCounter.tsx, DonationGoal.tsx, CounterLab.tsx, CounterLab.test.tsx |
| [cta-band](components/cta-band) | HighFive.tsx, GymTrial.tsx, CtaBandLab.tsx, CtaBandLab.test.tsx |
| [data-grid](components/data-grid) | PlanetGrid.tsx, OrderGrid.tsx, DataGridLab.tsx, DataGridLab.test.tsx |
| [data-tree](components/data-tree) | MenuTree.tsx, FileExplorer.tsx, TreeLab.tsx, TreeLab.test.tsx |
| [date](components/date) | BirthdayCountdown.tsx, FlightSearch.tsx, DatePickerLab.tsx, DatePickerLab.test.tsx |
| [date-range](components/date-range) | TripNights.tsx, SalesReport.tsx, DateRangePickerLab.tsx, DateRangePickerLab.test.tsx |
| [date-time](components/date-time) | Countdown.tsx, MeetupForm.tsx, DateTimeInputLab.tsx, DateTimeInputLab.test.tsx |
| [debugger](components/debugger) | RocketCountdown.tsx, DiscountDebug.tsx, DebuggerLab.tsx, DebuggerLab.test.tsx |
| [device-picker](components/device-picker) | PhoneShelf.tsx, ResponsiveReview.tsx, DevicePickerLab.tsx, DevicePickerLab.test.tsx |
| [device-preview](components/device-preview) | ShakeToUndo.tsx, SwipeGallery.tsx, DevicePreviewLab.tsx, DevicePreviewLab.test.tsx |
| [dialog](components/dialog) | LevelUp.tsx, DeleteProject.tsx, DialogLab.tsx, DialogLab.test.tsx |
| [disclosure](components/disclosure) | Spoiler.tsx, AdvancedSettings.tsx, DisclosureLab.tsx, DisclosureLab.test.tsx |
| [dock-layout](components/dock-layout) | MoodBoard.tsx, MailClient.tsx, DockLayoutLab.tsx, DockLayoutLab.test.tsx |
| [dot-matrix](components/dot-matrix) | LedMessage.tsx, BusStop.tsx, DotMatrixLab.tsx, DotMatrixLab.test.tsx |
| [drawer](components/drawer) | MusicQueue.tsx, FilterSheet.tsx, DrawerLab.tsx, DrawerLab.test.tsx |
| [easing](components/easing) | BounceBall.tsx, MenuMotionTuner.tsx, EasingCurveEditorLab.tsx, EasingCurveEditorLab.test.tsx |
| [editor-frame](components/editor-frame) | HaikuPad.tsx, SupportReply.tsx, EditorFrameLab.tsx, EditorFrameLab.test.tsx |
| [editors-code](components/editors-code) | ColorSwatch.tsx, DeployScript.tsx, CodeEditorLab.tsx, CodeEditorLab.test.tsx |
| [editors-tree](components/editors-tree) | PizzaOrder.tsx, RolePermissions.tsx, TreeEditorLab.tsx, TreeEditorLab.test.tsx |
| [empty](components/empty) | EmptyPlate.tsx, SearchResults.tsx, EmptyLab.tsx, EmptyLab.test.tsx |
| [error-box](components/error-box) | LostCat.tsx, OrdersPanel.tsx, ErrorBoxLab.tsx, ErrorBoxLab.test.tsx |
| [exploded-view](components/exploded-view) | LayerCake.tsx, ProfileAnatomy.tsx, ExplodedViewLab.tsx, ExplodedViewLab.test.tsx |
| [faq](components/faq) | RiddleFaq.tsx, CargoFaq.tsx, FaqLab.tsx, FaqLab.test.tsx |
| [feature-grid](components/feature-grid) | SuperpowerGrid.tsx, CoworkFeatures.tsx, FeatureGridLab.tsx, FeatureGridLab.test.tsx |
| [feed](components/feed) | HaikuFeed.tsx, CommunityFeed.tsx, FeedLab.tsx, FeedLab.test.tsx |
| [file-upload](components/file-upload) | AvatarDrop.tsx, JobApplication.tsx, FileUploadLab.tsx, FileUploadLab.test.tsx |
| [flip-clock](components/flip-clock) | NightStand.tsx, LaunchCountdown.tsx, FlipClockLab.tsx, FlipClockLab.test.tsx |
| [follow-button](components/follow-button) | ClubJoin.tsx, SuggestedList.tsx, FollowButtonLab.tsx, FollowButtonLab.test.tsx |
| [font](components/font) | ShopSign.tsx, BlogTypography.tsx, FontPickerLab.tsx, FontPickerLab.test.tsx |
| [format-toolbar](components/format-toolbar) | NeonSign.tsx, CommentBox.tsx, FormatToolbarLab.tsx, FormatToolbarLab.test.tsx |
| [forms-code](components/forms-code) | VaultLock.tsx, VerifyPhone.tsx, CodeInputLab.tsx, CodeInputLab.test.tsx |
| [funnel-chart](components/funnel-chart) | IdeaFunnel.tsx, SignupFunnel.tsx, FunnelChartLab.tsx, FunnelChartLab.test.tsx |
| [gantt](components/gantt) | GardenPlan.tsx, EventPlanning.tsx, GanttLab.tsx, GanttLab.test.tsx |
| [gauge](components/gauge) | RallyCar.tsx, ServerHealth.tsx, GaugeLab.tsx, GaugeLab.test.tsx |
| [gradient](components/gradient) | SkyPainter.tsx, ProfileCover.tsx, GradientEditorLab.tsx, GradientEditorLab.test.tsx |
| [grid](components/grid) | ColorWall.tsx, ProductList.tsx, GridLab.tsx, GridLab.test.tsx |
| [heatmap](components/heatmap) | WaterHabit.tsx, ServerLoad.tsx, HeatmapLab.tsx, HeatmapLab.test.tsx |
| [hero](components/hero) | LaunchCountdown.tsx, CafeHero.tsx, HeroLab.tsx, HeroLab.test.tsx |
| [histogram](components/histogram) | DiceRolls.tsx, PageLoadTimes.tsx, HistogramLab.tsx, HistogramLab.test.tsx |
| [honest-compare](components/honest-compare) | CatOrDog.tsx, NotesAppCompare.tsx, HonestCompareLab.tsx, HonestCompareLab.test.tsx |
| [horizontal-scroll](components/horizontal-scroll) | ColorStrip.tsx, CaseStudies.tsx, HorizontalScrollLab.tsx, HorizontalScrollLab.test.tsx |
| [icon-button](components/icon-button) | DayNight.tsx, ShareBar.tsx, IconButtonLab.tsx, IconButtonLab.test.tsx |
| [icon-picker](components/icon-picker) | AppIconStudio.tsx, BudgetCategories.tsx, IconPickerLab.tsx, IconPickerLab.test.tsx |
| [icon-tile](components/icon-tile) | WeatherWeek.tsx, FeatureGrid.tsx, IconTileLab.tsx, IconTileLab.test.tsx |
| [image-cropper](components/image-cropper) | StickerMaker.tsx, AvatarUpload.tsx, ImageCropperLab.tsx, ImageCropperLab.test.tsx |
| [joined](components/joined) | SearchPill.tsx, SettingsGroup.tsx, JoinedLab.tsx, JoinedLab.test.tsx |
| [json](components/json) | HeroCard.tsx, FeatureFlags.tsx, JsonEditorLab.tsx, JsonEditorLab.test.tsx |
| [json-view](components/json-view) | LiveState.tsx, ApiResponse.tsx, JsonViewLab.tsx, JsonViewLab.test.tsx |
| [kanban](components/kanban) | ReadingBoard.tsx, SprintBoard.tsx, KanbanLab.tsx, KanbanLab.test.tsx |
| [kbd](components/kbd) | ShortcutOfTheDay.tsx, ShortcutSheet.tsx, KbdLab.tsx, KbdLab.test.tsx |
| [key-value](components/key-value) | PlanetCard.tsx, CustomerDetail.tsx, KeyValueLab.tsx, KeyValueLab.test.tsx |
| [key-value-editor](components/key-value-editor) | CakeRecipe.tsx, EnvSettings.tsx, KeyValueEditorLab.tsx, KeyValueEditorLab.test.tsx |
| [keyframes](components/keyframes) | Heartbeat.tsx, ToastEntrance.tsx, KeyframeTimelineLab.tsx, KeyframeTimelineLab.test.tsx |
| [layout](components/layout) | Magazine.tsx, Dashboard.tsx, LayoutLab.tsx, LayoutLab.test.tsx |
| [layout-window](components/layout-window) | RetroDesk.tsx, ChatPopup.tsx, WindowLab.tsx, WindowLab.test.tsx |
| [level-meter](components/level-meter) | MixingDesk.tsx, MicCheck.tsx, LevelMeterLab.tsx, LevelMeterLab.test.tsx |
| [like-button](components/like-button) | StarRating.tsx, PhotoLikes.tsx, LikeButtonLab.tsx, LikeButtonLab.test.tsx |
| [line-chart](components/line-chart) | StepRace.tsx, ShopRevenue.tsx, LineChartLab.tsx, LineChartLab.test.tsx |
| [link-card](components/link-card) | LearnPath.tsx, AdminHome.tsx, LinkCardLab.tsx, LinkCardLab.test.tsx |
| [list-editor](components/list-editor) | PackingList.tsx, ProductFeatures.tsx, ListEditorLab.tsx, ListEditorLab.test.tsx |
| [list-row](components/list-row) | Playlist.tsx, SettingsMenu.tsx, ListRowLab.tsx, ListRowLab.test.tsx |
| [live-counter](components/live-counter) | HeartCounter.tsx, DonationCounter.tsx, LiveCounterLab.tsx, LiveCounterLab.test.tsx |
| [live-feed](components/live-feed) | BirdWatch.tsx, ShopActivity.tsx, LiveFeedLab.tsx, LiveFeedLab.test.tsx |
| [live-status](components/live-status) | CookieJar.tsx, MailSelection.tsx, LiveStatusLab.tsx, LiveStatusLab.test.tsx |
| [loader](components/loader) | KettleLoader.tsx, DashboardOverlay.tsx, LoaderLab.tsx, LoaderLab.test.tsx |
| [logo-cloud](components/logo-cloud) | EmojiParade.tsx, CafePartners.tsx, LogoCloudLab.tsx, LogoCloudLab.test.tsx |
| [loudness-graph](components/loudness-graph) | LoudnessRide.tsx, StreamCheck.tsx, LoudnessGraphLab.tsx, LoudnessGraphLab.test.tsx |
| [made-with-march](components/made-with-march) | HeartSwap.tsx, SiteFooter.tsx, MadeWithMarchLab.tsx, MadeWithMarchLab.test.tsx |
| [markdown](components/markdown) | Postcard.tsx, IssueForm.tsx, MarkdownEditorLab.tsx, MarkdownEditorLab.test.tsx |
| [media](components/media) | MoodBoard.tsx, ChatAttachments.tsx, MediaLab.tsx, MediaLab.test.tsx |
| [media-grid](components/media-grid) | TripAlbum.tsx, PostPhotos.tsx, MediaGridLab.tsx, MediaGridLab.test.tsx |
| [menu](components/menu) | MoodMenu.tsx, OrderRows.tsx, MenuLab.tsx, MenuLab.test.tsx |
| [multi-select](components/multi-select) | PizzaBuilder.tsx, PublishPost.tsx, MultiSelectLab.tsx, MultiSelectLab.test.tsx |
| [nav-menu](components/nav-menu) | PlanetGuide.tsx, ShopAdmin.tsx, NavMenuLab.tsx, NavMenuLab.test.tsx |
| [nav-sidebar](components/nav-sidebar) | QuestMenu.tsx, AdminShell.tsx, NavSidebarLab.tsx, NavSidebarLab.test.tsx |
| [network-graph](components/network-graph) | Constellation.tsx, ModuleDeps.tsx, NetworkGraphLab.tsx, NetworkGraphLab.test.tsx |
| [network-throttle](components/network-throttle) | LoadingRace.tsx, OfflineFeed.tsx, NetworkThrottleLab.tsx, NetworkThrottleLab.test.tsx |
| [newsletter](components/newsletter) | SecretClub.tsx, BookstoreBulletin.tsx, NewsletterLab.tsx, NewsletterLab.test.tsx |
| [not-for-you](components/not-for-you) | GrumpyCat.tsx, MealKitFit.tsx, NotForYouLab.tsx, NotForYouLab.test.tsx |
| [number](components/number) | BillSplit.tsx, GroceryOrder.tsx, NumberInputLab.tsx, NumberInputLab.test.tsx |
| [odometer](components/odometer) | TripMeter.tsx, EnergyMeter.tsx, OdometerLab.tsx, OdometerLab.test.tsx |
| [option-list](components/option-list) | MoodBoard.tsx, SlashMenu.tsx, OptionListLab.tsx, OptionListLab.test.tsx |
| [oscilloscope](components/oscilloscope) | RetroSynth.tsx, MicCheck.tsx, OscilloscopeLab.tsx, OscilloscopeLab.test.tsx |
| [overflow-text](components/overflow-text) | NowPlaying.tsx, InboxList.tsx, OverflowTextLab.tsx, OverflowTextLab.test.tsx |
| [overflow-toolbar](components/overflow-toolbar) | PaintBox.tsx, MailToolbar.tsx, OverflowToolbarLab.tsx, OverflowToolbarLab.test.tsx |
| [overlay](components/overlay) | NightSky.tsx, EventHero.tsx, OverlayLab.tsx, OverlayLab.test.tsx |
| [overlay-scope](components/overlay-scope) | PhoneMock.tsx, TwoApps.tsx, OverlayScopeLab.tsx, OverlayScopeLab.test.tsx |
| [page-dots](components/page-dots) | StoryDots.tsx, Onboarding.tsx, PageDotsLab.tsx, PageDotsLab.test.tsx |
| [pagination](components/pagination) | QuoteDeck.tsx, MemberList.tsx, PaginationLab.tsx, PaginationLab.test.tsx |
| [panel-header](components/panel-header) | MusicPanel.tsx, FilterPanel.tsx, PanelHeaderLab.tsx, PanelHeaderLab.test.tsx |
| [parallax](components/parallax) | StarField.tsx, TravelBanner.tsx, ParallaxLab.tsx, ParallaxLab.test.tsx |
| [password](components/password) | StrengthMeter.tsx, ChangePassword.tsx, PasswordInputLab.tsx, PasswordInputLab.test.tsx |
| [period-nav](components/period-nav) | MoonPhases.tsx, MonthlyBudget.tsx, PeriodNavLab.tsx, PeriodNavLab.test.tsx |
| [phone](components/phone) | CountryDial.tsx, DeliveryContact.tsx, PhoneInputLab.tsx, PhoneInputLab.test.tsx |
| [picture](components/picture) | Postcard.tsx, ArticleCover.tsx, PictureLab.tsx, PictureLab.test.tsx |
| [pie-chart](components/pie-chart) | PizzaSlices.tsx, TrafficSources.tsx, PieChartLab.tsx, PieChartLab.test.tsx |
| [popover](components/popover) | EmojiNote.tsx, ShareLink.tsx, PopoverLab.tsx, PopoverLab.test.tsx |
| [post-card](components/post-card) | CatPost.tsx, ClubAnnouncement.tsx, PostCardLab.tsx, PostCardLab.test.tsx |
| [presentation](components/presentation) | QuizDeck.tsx, PitchDeck.tsx, PresentationLab.tsx, PresentationLab.test.tsx |
| [pricing](components/pricing) | CatFood.tsx, GymPlans.tsx, PricingLab.tsx, PricingLab.test.tsx |
| [profile-header](components/profile-header) | PlantProfile.tsx, ClubProfile.tsx, ProfileHeaderLab.tsx, ProfileHeaderLab.test.tsx |
| [progress](components/progress) | PizzaOven.tsx, UploadQueue.tsx, ProgressLab.tsx, ProgressLab.test.tsx |
| [progress-ring](components/progress-ring) | PlantWater.tsx, CourseProgress.tsx, ProgressRingLab.tsx, ProgressRingLab.test.tsx |
| [project-detail](components/project-detail) | ScienceFair.tsx, ArchitectureCase.tsx, ProjectDetailLab.tsx, ProjectDetailLab.test.tsx |
| [project-grid](components/project-grid) | PetShelter.tsx, StudioWork.tsx, ProjectGridLab.tsx, ProjectGridLab.test.tsx |
| [property-grid](components/property-grid) | AvatarMaker.tsx, NotificationSettings.tsx, PropertyGridLab.tsx, PropertyGridLab.test.tsx |
| [pull-to-refresh](components/pull-to-refresh) | FortuneCookie.tsx, NewsFeed.tsx, PullToRefreshLab.tsx, PullToRefreshLab.test.tsx |
| [radar-chart](components/radar-chart) | CoffeeProfile.tsx, LaptopCompare.tsx, RadarChartLab.tsx, RadarChartLab.test.tsx |
| [radial-bar-chart](components/radial-bar-chart) | ActivityRings.tsx, ServerLoad.tsx, RadialBarChartLab.tsx, RadialBarChartLab.test.tsx |
| [radio-group](components/radio-group) | CoffeeSize.tsx, ShippingStep.tsx, RadioGroupLab.tsx, RadioGroupLab.test.tsx |
| [rating](components/rating) | CoffeeStrength.tsx, OrderReview.tsx, RatingLab.tsx, RatingLab.test.tsx |
| [reaction-picker](components/reaction-picker) | MoodMeter.tsx, MessageReactions.tsx, ReactionPickerLab.tsx, ReactionPickerLab.test.tsx |
| [reply-quote](components/reply-quote) | QuoteOfTheDay.tsx, ComposerReply.tsx, ReplyQuoteLab.tsx, ReplyQuoteLab.test.tsx |
| [resize-handle](components/resize-handle) | StretchyNote.tsx, SidebarPanel.tsx, ResizeHandleLab.tsx, ResizeHandleLab.test.tsx |
| [rich-text](components/rich-text) | ShortNote.tsx, ReleaseNotes.tsx, RichTextEditorLab.tsx, RichTextEditorLab.test.tsx |
| [roadmap](components/roadmap) | PizzaTracker.tsx, ProductRoadmap.tsx, RoadmapLab.tsx, RoadmapLab.test.tsx |
| [routing](components/routing) | BookClub.tsx, TeamInbox.tsx, RoutingLab.tsx, RoutingLab.test.tsx |
| [row-tools](components/row-tools) | FlavorRanking.tsx, DeliveryRoute.tsx, RowToolsLab.tsx, RowToolsLab.test.tsx |
| [sankey-chart](components/sankey-chart) | CoffeeBar.tsx, SignupFunnel.tsx, SankeyChartLab.tsx, SankeyChartLab.test.tsx |
| [scatter-chart](components/scatter-chart) | FireflyJar.tsx, AdSpend.tsx, ScatterChartLab.tsx, ScatterChartLab.test.tsx |
| [scheduler](components/scheduler) | MoonPhases.tsx, ClinicBookings.tsx, SchedulerLab.tsx, SchedulerLab.test.tsx |
| [schema](components/schema) | PizzaOrder.tsx, SignUp.tsx, FormLab.tsx, FormLab.test.tsx |
| [scroll-progress](components/scroll-progress) | ThickBar.tsx, ArticleProgress.tsx, ScrollProgressLab.tsx, ScrollProgressLab.test.tsx |
| [scroll-story](components/scroll-story) | SeasonStory.tsx, SavingsStory.tsx, ScrollStoryLab.tsx, ScrollStoryLab.test.tsx |
| [scroll-to-top](components/scroll-to-top) | Elevator.tsx, ArticleReader.tsx, ScrollToTopLab.tsx, ScrollToTopLab.test.tsx |
| [search-box](components/search-box) | EmojiFinder.tsx, MemberSearch.tsx, SearchBoxLab.tsx, SearchBoxLab.test.tsx |
| [secret](components/secret) | WifiCard.tsx, PaymentMethods.tsx, SecretLab.tsx, SecretLab.test.tsx |
| [section-head](components/section-head) | HeadlineDice.tsx, BakeryIntro.tsx, SectionHeadLab.tsx, SectionHeadLab.test.tsx |
| [section-label](components/section-label) | FruitBasket.tsx, FileSidebar.tsx, SectionLabelLab.tsx, SectionLabelLab.test.tsx |
| [section-timeline](components/section-timeline) | SummitTrail.tsx, ArticleReader.tsx, SectionTimelineLab.tsx, SectionTimelineLab.test.tsx |
| [segmented](components/segmented) | Thermometer.tsx, SalesReport.tsx, SegmentedLab.tsx, SegmentedLab.test.tsx |
| [select](components/select) | MoodSelect.tsx, ShippingAddress.tsx, SelectLab.tsx, SelectLab.test.tsx |
| [site-footer](components/site-footer) | SeasonFooter.tsx, CoffeeFooter.tsx, SiteFooterLab.tsx, SiteFooterLab.test.tsx |
| [site-nav](components/site-nav) | MoodNav.tsx, BakeryNav.tsx, SiteNavLab.tsx, SiteNavLab.test.tsx |
| [site-section](components/site-section) | MoodSection.tsx, YogaClasses.tsx, SiteSectionLab.tsx, SiteSectionLab.test.tsx |
| [skeleton](components/skeleton) | PhotoFrame.tsx, ProfileCard.tsx, SkeletonLab.tsx, SkeletonLab.test.tsx |
| [slider](components/slider) | SpiceLevel.tsx, LoanCalculator.tsx, SliderLab.tsx, SliderLab.test.tsx |
| [spacer](components/spacer) | PlayerBar.tsx, TopBar.tsx, SpacerLab.tsx, SpacerLab.test.tsx |
| [sparkline](components/sparkline) | Heartbeat.tsx, StockWatch.tsx, SparklineLab.tsx, SparklineLab.test.tsx |
| [spectrum](components/spectrum) | PartyLights.tsx, PodcastPlayer.tsx, SpectrumLab.tsx, SpectrumLab.test.tsx |
| [spinner](components/spinner) | MagicEightBall.tsx, SaveButton.tsx, SpinnerLab.tsx, SpinnerLab.test.tsx |
| [split-flap](components/split-flap) | WordFlip.tsx, Departures.tsx, SplitFlapLab.tsx, SplitFlapLab.test.tsx |
| [splitter](components/splitter) | BeforeAfter.tsx, MailClient.tsx, SplitterLab.tsx, SplitterLab.test.tsx |
| [stack](components/stack) | TagCloud.tsx, EditorToolbar.tsx, StackLab.tsx, StackLab.test.tsx |
| [stat](components/stat) | PiggyBank.tsx, SaasMetrics.tsx, StatLab.tsx, StatLab.test.tsx |
| [stat-tile](components/stat-tile) | StepCounter.tsx, SalesKpis.tsx, StatTileLab.tsx, StatTileLab.test.tsx |
| [stats-band](components/stats-band) | CoffeeMeter.tsx, TreeStats.tsx, StatsBandLab.tsx, StatsBandLab.test.tsx |
| [status-bar](components/status-bar) | GameHud.tsx, EditorStatus.tsx, StatusBarLab.tsx, StatusBarLab.test.tsx |
| [status-dot](components/status-dot) | TrafficLight.tsx, TeamPresence.tsx, StatusDotLab.tsx, StatusDotLab.test.tsx |
| [stepper](components/stepper) | PizzaStepper.tsx, EventWizard.tsx, StepperLab.tsx, StepperLab.test.tsx |
| [steps](components/steps) | TeaSteps.tsx, OrderTracking.tsx, StepsLab.tsx, StepsLab.test.tsx |
| [stereo-vu](components/stereo-vu) | TapeDeck.tsx, PodcastMonitor.tsx, StereoVuLab.tsx, StereoVuLab.test.tsx |
| [stopwatch](components/stopwatch) | FiveSeconds.tsx, RunningLaps.tsx, StopwatchLab.tsx, StopwatchLab.test.tsx |
| [story-progress](components/story-progress) | Countdown.tsx, Onboarding.tsx, StoryProgressLab.tsx, StoryProgressLab.test.tsx |
| [story-ring](components/story-ring) | FriendsTray.tsx, MyStory.tsx, StoryRingLab.tsx, StoryRingLab.test.tsx |
| [story-viewer](components/story-viewer) | ColorDiary.tsx, StoryTray.tsx, StoryViewerLab.tsx, StoryViewerLab.test.tsx |
| [stream-graph](components/stream-graph) | MoodRiver.tsx, NewsTopics.tsx, StreamGraphLab.tsx, StreamGraphLab.test.tsx |
| [sunburst-chart](components/sunburst-chart) | Playlist.tsx, DiskUsage.tsx, SunburstChartLab.tsx, SunburstChartLab.test.tsx |
| [swatch](components/swatch) | TShirtPainter.tsx, ProductVariant.tsx, SwatchLab.tsx, SwatchLab.test.tsx |
| [table](components/table) | Snacks.tsx, Members.tsx, TableLab.tsx, TableLab.test.tsx |
| [tabs](components/tabs) | WeekWeather.tsx, FileTabs.tsx, TabsLab.tsx, TabsLab.test.tsx |
| [terminal](components/terminal) | FortuneTerminal.tsx, OrderConsole.tsx, TerminalLab.tsx, TerminalLab.test.tsx |
| [testimonials](components/testimonials) | PetReviews.tsx, RestaurantWall.tsx, TestimonialsLab.tsx, TestimonialsLab.test.tsx |
| [text-input](components/text-input) | GiftCode.tsx, CheckoutForm.tsx, TextInputLab.tsx, TextInputLab.test.tsx |
| [textarea](components/textarea) | HaikuPad.tsx, SupportTicket.tsx, TextareaLab.tsx, TextareaLab.test.tsx |
| [theme-editor](components/theme-editor) | OneColorTheme.tsx, BrandThemeSettings.tsx, ThemeEditorLab.tsx, ThemeEditorLab.test.tsx |
| [theme-menu](components/theme-menu) | ThemePostcard.tsx, AccountBar.tsx, ThemeMenuLab.tsx, ThemeMenuLab.test.tsx |
| [thermometer](components/thermometer) | TeaKettle.tsx, WeatherCard.tsx, ThermometerLab.tsx, ThermometerLab.test.tsx |
| [thread-nav](components/thread-nav) | RecipeThread.tsx, ShopAdmin.tsx, ThreadNavLab.tsx, ThreadNavLab.test.tsx |
| [time](components/time) | SleepCalc.tsx, OpeningHours.tsx, TimeInputLab.tsx, TimeInputLab.test.tsx |
| [time-ruler](components/time-ruler) | EggTimer.tsx, VideoScrubber.tsx, TimeRulerLab.tsx, TimeRulerLab.test.tsx |
| [timeline](components/timeline) | RocketLaunch.tsx, OrderTracking.tsx, TimelineLab.tsx, TimelineLab.test.tsx |
| [toast](components/toast) | Achievements.tsx, ArchiveUndo.tsx, ToastLab.tsx, ToastLab.test.tsx |
| [toggle](components/toggle) | AirplaneMode.tsx, PrivacySettings.tsx, ToggleLab.tsx, ToggleLab.test.tsx |
| [tooltip](components/tooltip) | PeriodicTable.tsx, EditorTools.tsx, TooltipLab.tsx, TooltipLab.test.tsx |
| [tree-view](components/tree-view) | RecipeBook.tsx, DriveBrowser.tsx, TreeViewLab.tsx, TreeViewLab.test.tsx |
| [treemap](components/treemap) | CandyJar.tsx, DiskUsage.tsx, TreemapLab.tsx, TreemapLab.test.tsx |
| [typing-indicator](components/typing-indicator) | NightOwls.tsx, ChatFooter.tsx, TypingIndicatorLab.tsx, TypingIndicatorLab.test.tsx |
| [undo-redo](components/undo-redo) | EmojiPainter.tsx, TaskBoard.tsx, UndoRedoLab.tsx, UndoRedoLab.test.tsx |
| [verified-mark](components/verified-mark) | ProfileName.tsx, CommentList.tsx, VerifiedMarkLab.tsx, VerifiedMarkLab.test.tsx |
| [video-background](components/video-background) | MoodSwitch.tsx, HotelHero.tsx, VideoBackgroundLab.tsx, VideoBackgroundLab.test.tsx |
| [virtual-list](components/virtual-list) | StarCount.tsx, ChatHistory.tsx, VirtualListLab.tsx, VirtualListLab.test.tsx |
| [waterfall-chart](components/waterfall-chart) | PiggyBank.tsx, ProfitBridge.tsx, WaterfallChartLab.tsx, WaterfallChartLab.test.tsx |
| [waveform](components/waveform) | VoiceNote.tsx, PodcastPlayer.tsx, WaveformLab.tsx, WaveformLab.test.tsx |
| [web-reveal](components/web-reveal) | EmojiParade.tsx, WhyUs.tsx, RevealLab.tsx, RevealLab.test.tsx |
| [wizard](components/wizard) | CoffeeWizard.tsx, EventSignup.tsx, WizardLab.tsx, WizardLab.test.tsx |
