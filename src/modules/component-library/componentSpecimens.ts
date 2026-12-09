import {
  strings,
  developerCatalogStrings,
  interactiveComponentStrings as interactive,
  portalUiStrings,
  componentExpansionStrings as added,
  componentBrowserStrings as browser,
  collectionMotionStrings as collectionMotion,
  formMotionStrings as formMotion,
  microInteractionStrings,
} from '@/strings';

import { AnimatedCounterShowcase } from './components/AnimatedCounterShowcase';
import { AssigneePickerShowcase } from './components/AssigneePickerShowcase';
import { AvatarsShowcase } from './components/AvatarsShowcase';
import { BulkSelectionShowcase } from './components/BulkSelectionShowcase';
import { ButtonsShowcase } from './components/ButtonsShowcase';
import { CardSwapShowcase } from './components/CardSwapShowcase';
import { CardsShowcase } from './components/CardsShowcase';
import { AspectRatioShowcase, MarqueeShowcase, PaginationShowcase } from './components/CollectionMotionShowcase';
import { CollectionShowcase } from './components/CollectionShowcase';
import { ComboboxShowcase } from './components/ComboboxShowcase';
import { CreateMenuShowcase } from './components/CreateMenuShowcase';
import { DateRangeShowcase } from './components/DateRangeShowcase';
import { EditingShowcase } from './components/EditingShowcase';
import { EmptyStatesShowcase } from './components/EmptyStatesShowcase';
import { FeedbackShowcase } from './components/FeedbackShowcase';
import { PasswordRevealShowcase, WheelPickerShowcase } from './components/FormMotionShowcase';
import { FoundationsShowcase } from './components/FoundationsShowcase';
import { ImageCompareShowcase } from './components/ImageCompareShowcase';
import { InputsShowcase } from './components/InputsShowcase';
import { InteractionsShowcase } from './components/InteractionsShowcase';
import { MediaShowcase } from './components/MediaShowcase';
import {
  AddToCartPreview,
  ClapButtonPreview,
  ConfettiPreview,
  DownloadButtonPreview,
  PollVotePreview,
  ReactionPickerPreview,
  TaskCheckPreview,
} from './components/MicroInteractionsShowcase';
import { MotionShowcase } from './components/MotionShowcase';
import { OrbitCarouselShowcase } from './components/OrbitCarouselShowcase';
import { PatternsShowcase } from './components/PatternsShowcase';
import { SectionsShowcase } from './components/SectionsShowcase';
import { SelectionShowcase } from './components/SelectionShowcase';
import { StepPlayerShowcase } from './components/StepPlayerShowcase';
import { TableShowcase } from './components/TableShowcase';
import { ThemeShowcase } from './components/ThemeShowcase';
import { TilesShowcase } from './components/TilesShowcase';
import { TimeScrubberShowcase } from './components/TimeScrubberShowcase';
import { UploadsShowcase } from './components/UploadsShowcase';
import { ValueControlsShowcase } from './components/ValueControlsShowcase';
import { VoiceNoteShowcase } from './components/VoiceNoteShowcase';
import type { ComponentSpecimen } from './models/componentSpecimen';

const copy = strings.componentLibrary;
const micro = microInteractionStrings.specimens;
export const componentCategories = [
  'foundations',
  'inputs',
  'data',
  'feedback',
  'media',
] as const;

export const componentReferences: readonly ComponentSpecimen[] = [
  {
    id: 'theme',
    title: strings.designSystem.theme,
    description: browser.categoryHints.foundations,
    category: 'foundations',
    icon: 'sun',
    keywords: browser.keywords.theme,
    Preview: ThemeShowcase,
  },
  {
    id: 'foundations',
    title: developerCatalogStrings.tokens,
    description: developerCatalogStrings.tokensHint,
    category: 'foundations',
    icon: 'layers',
    keywords: browser.keywords.foundations,
    Preview: FoundationsShowcase,
  },
];

export const componentSpecimens: readonly ComponentSpecimen[] = [
  {
    id: 'buttons',
    title: copy.buttons,
    description: copy.buttonsHint,
    category: 'foundations',
    icon: 'plus',
    keywords: browser.keywords.buttons,
    Preview: ButtonsShowcase,
  },
  {
    id: 'avatars',
    title: added.examples.avatarsTitle,
    description: added.examples.avatarsDescription,
    category: 'foundations',
    icon: 'user',
    keywords: browser.keywords.avatars,
    Preview: AvatarsShowcase,
  },
  {
    id: 'motion',
    title: strings.designSystem.motion,
    description: strings.designSystem.motionHint,
    category: 'foundations',
    icon: 'sparkles',
    keywords: browser.keywords.motion,
    Preview: MotionShowcase,
  },
  {
    id: 'inputs',
    title: copy.inputs,
    description: copy.inputsHint,
    category: 'inputs',
    icon: 'file',
    keywords: browser.keywords.inputs,
    Preview: InputsShowcase,
  },
  {
    id: 'selection',
    title: copy.selection,
    description: copy.selectionHint,
    category: 'inputs',
    icon: 'check',
    keywords: browser.keywords.selection,
    Preview: SelectionShowcase,
  },
  {
    id: 'password-reveal',
    title: formMotion.password.title,
    description: formMotion.password.description,
    category: 'inputs',
    icon: 'lock',
    keywords: browser.keywords.passwordReveal,
    Preview: PasswordRevealShowcase,
  },
  {
    id: 'wheel-picker',
    title: formMotion.wheel.title,
    description: formMotion.wheel.description,
    category: 'inputs',
    icon: 'listBullet',
    keywords: browser.keywords.wheelPicker,
    Preview: WheelPickerShowcase,
  },
  {
    id: 'tiles',
    title: copy.tiles,
    description: copy.tilesHint,
    category: 'inputs',
    icon: 'grid',
    keywords: browser.keywords.tiles,
    Preview: TilesShowcase,
  },
  {
    id: 'combobox',
    title: added.examples.comboTitle,
    description: added.examples.comboDescription,
    category: 'inputs',
    icon: 'search',
    keywords: browser.keywords.combobox,
    Preview: ComboboxShowcase,
  },
  {
    id: 'dateRange',
    title: added.examples.rangeTitle,
    description: added.examples.rangeDescription,
    category: 'inputs',
    icon: 'calendar',
    keywords: browser.keywords.dateRange,
    Preview: DateRangeShowcase,
  },
  {
    id: 'values',
    title: strings.valueControls.title,
    description: strings.valueControls.description,
    category: 'inputs',
    icon: 'filter',
    keywords: browser.keywords.values,
    Preview: ValueControlsShowcase,
  },
  {
    id: 'sections',
    title: copy.formSections,
    description: copy.formSectionsHint,
    category: 'inputs',
    icon: 'file',
    keywords: browser.keywords.sections,
    Preview: SectionsShowcase,
  },
  {
    id: 'assignee-picker',
    title: interactive.assignees.title,
    description: interactive.assignees.description,
    category: 'inputs',
    icon: 'user',
    keywords: interactive.assignees.keywords,
    Preview: AssigneePickerShowcase,
  },
  {
    id: 'time-scrubber',
    title: interactive.time.title,
    description: interactive.time.description,
    category: 'inputs',
    icon: 'clock',
    keywords: interactive.time.keywords,
    Preview: TimeScrubberShowcase,
  },
  {
    id: 'patterns',
    title: copy.patterns,
    description: copy.patternsHint,
    category: 'data',
    icon: 'layers',
    keywords: browser.keywords.patterns,
    Preview: PatternsShowcase,
  },
  {
    id: 'table',
    title: copy.table,
    description: copy.tableHint,
    category: 'data',
    icon: 'table',
    keywords: browser.keywords.table,
    Preview: TableShowcase,
  },
  {
    id: 'bulk',
    title: added.examples.selectionTitle,
    description: added.examples.selectionDescription,
    category: 'data',
    icon: 'table',
    keywords: browser.keywords.bulk,
    Preview: BulkSelectionShowcase,
  },
  {
    id: 'cards',
    title: copy.cards,
    description: copy.cardsHint,
    category: 'data',
    icon: 'card',
    keywords: browser.keywords.cards,
    Preview: CardsShowcase,
  },
  {
    id: 'collections',
    title: strings.designSystem.reorder,
    description: strings.designSystem.advancedHint,
    category: 'data',
    icon: 'listBullet',
    keywords: browser.keywords.collections,
    Preview: CollectionShowcase,
  },
  {
    id: 'animated-counter',
    title: interactive.animatedCounter.title,
    description: interactive.animatedCounter.description,
    category: 'data',
    icon: 'chart',
    keywords: interactive.animatedCounter.keywords,
    Preview: AnimatedCounterShowcase,
  },
  {
    id: 'pagination',
    title: collectionMotion.pagination.title,
    description: collectionMotion.pagination.description,
    category: 'data',
    icon: 'listNumbered',
    keywords: browser.keywords.pagination,
    Preview: PaginationShowcase,
  },
  {
    id: 'marquee',
    title: collectionMotion.marquee.title,
    description: collectionMotion.marquee.description,
    category: 'data',
    icon: 'layers',
    keywords: browser.keywords.marquee,
    Preview: MarqueeShowcase,
  },
  {
    id: 'feedback',
    title: copy.feedback,
    description: copy.feedbackHint,
    category: 'feedback',
    icon: 'bell',
    keywords: browser.keywords.feedback,
    Preview: FeedbackShowcase,
  },
  {
    id: 'empty',
    anchor: 'empty-states',
    title: copy.emptyStates,
    description: copy.emptyStatesHint,
    category: 'feedback',
    icon: 'info',
    keywords: browser.keywords.empty,
    Preview: EmptyStatesShowcase,
  },
  {
    id: 'interactions',
    title: portalUiStrings.library.title,
    description: portalUiStrings.library.description,
    category: 'feedback',
    icon: 'star',
    keywords: browser.keywords.interactions,
    Preview: InteractionsShowcase,
  },
  {
    id: 'create-menu',
    title: interactive.create.title,
    description: interactive.create.description,
    category: 'feedback',
    icon: 'plus',
    keywords: interactive.create.keywords,
    Preview: CreateMenuShowcase,
  },
  {
    id: 'media',
    title: strings.designSystem.media,
    description: strings.designSystem.mediaHint,
    category: 'media',
    icon: 'image',
    keywords: browser.keywords.media,
    Preview: MediaShowcase,
  },
  {
    id: 'add-to-cart',
    ...micro.addToCart,
    category: 'feedback',
    icon: 'bag',
    Preview: AddToCartPreview,
  },
  {
    id: 'clap-button',
    ...micro.clap,
    category: 'feedback',
    icon: 'heart',
    Preview: ClapButtonPreview,
  },
  {
    id: 'confetti',
    ...micro.confetti,
    category: 'feedback',
    icon: 'sparkles',
    Preview: ConfettiPreview,
  },
  {
    id: 'download-button',
    ...micro.download,
    category: 'feedback',
    icon: 'arrowDown',
    Preview: DownloadButtonPreview,
  },
  {
    id: 'poll-vote',
    ...micro.poll,
    category: 'feedback',
    icon: 'chart',
    Preview: PollVotePreview,
  },
  {
    id: 'reaction-picker',
    ...micro.reaction,
    category: 'feedback',
    icon: 'smile',
    Preview: ReactionPickerPreview,
  },
  {
    id: 'task-check',
    ...micro.task,
    category: 'feedback',
    icon: 'checklist',
    Preview: TaskCheckPreview,
  },
  {
    id: 'aspect-ratio',
    title: collectionMotion.aspect.title,
    description: collectionMotion.aspect.description,
    category: 'media',
    icon: 'image',
    keywords: browser.keywords.aspectRatio,
    Preview: AspectRatioShowcase,
  },
  {
    id: 'uploads',
    title: added.examples.uploadTitle,
    description: added.examples.uploadDescription,
    category: 'media',
    icon: 'upload',
    keywords: browser.keywords.uploads,
    Preview: UploadsShowcase,
  },
  {
    id: 'editing',
    title: strings.designSystem.advanced,
    description: strings.designSystem.advancedHint,
    category: 'media',
    icon: 'code',
    keywords: browser.keywords.editing,
    Preview: EditingShowcase,
  },
  {
    id: 'card-swap',
    title: interactive.cardSwap.title,
    description: interactive.cardSwap.description,
    category: 'media',
    icon: 'layers',
    keywords: interactive.cardSwap.keywords,
    Preview: CardSwapShowcase,
  },
  {
    id: 'orbit-carousel',
    title: interactive.orbit.title,
    description: interactive.orbit.description,
    category: 'media',
    icon: 'image',
    keywords: interactive.orbit.keywords,
    Preview: OrbitCarouselShowcase,
  },
  {
    id: 'step-player',
    title: interactive.stepPlayer.title,
    description: interactive.stepPlayer.description,
    category: 'media',
    icon: 'play',
    keywords: interactive.stepPlayer.keywords,
    Preview: StepPlayerShowcase,
  },
  {
    id: 'image-compare',
    title: interactive.compare.title,
    description: interactive.compare.description,
    category: 'media',
    icon: 'image',
    keywords: interactive.compare.keywords,
    Preview: ImageCompareShowcase,
  },
  {
    id: 'voice-note',
    title: interactive.voice.title,
    description: interactive.voice.description,
    category: 'media',
    icon: 'microphone',
    keywords: interactive.voice.keywords,
    Preview: VoiceNoteShowcase,
  },
];
