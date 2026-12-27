export { PhotoGallery } from './components/PhotoGallery/PhotoGallery'
export type { PhotoItem, PhotoGalleryProps } from './components/PhotoGallery/PhotoGallery'

export { SectionProvider } from './context/SectionProvider'
export { useSectionTheme } from './hooks/useSectionTheme'
export type { SectionTheme } from './hooks/useSectionTheme'
export { SiteHeader, NavItem, NavDropdown, Breadcrumb } from './components/SiteHeader'
export type { NavItemConfig, BreadcrumbItem } from './components/SiteHeader'
export { Footer } from './components/Footer'
export { UnitPage } from './components/UnitPage'
export { UnitSection } from './components/UnitSection'
export type { UnitSectionProps } from './components/UnitSection'
export { UniformItemCard } from './components/UniformItemCard'
export type { UniformItemCardProps, UniformSize } from './components/UniformItemCard'
export { StatusMessage } from './components/StatusMessage'
export type { StatusMessageProps, StatusLevel } from './components/StatusMessage'
export { EventStageBadge, EVENT_STAGE_LABELS } from './primitives/EventStageBadge'
export type { EventStage, EventStageBadgeProps } from './primitives/EventStageBadge'
export {
  EventKindLabel,
  EVENT_KIND_BORDERS,
  EVENT_KIND_LABELS,
  EVENT_KIND_PANELS,
} from './primitives/EventKindLabel'
export type { EventKind, EventKindLabelProps } from './primitives/EventKindLabel'
export { EventArtwork } from './primitives/EventArtwork'
export type { EventTheme, EventArtworkProps } from './primitives/EventArtwork'
export { EventPhotoCard } from './components/EventPhotoCard'
export type { EventPhotoCardProps } from './components/EventPhotoCard'
export { EventTimeline } from './components/EventTimeline'
export type { EventTimelineProps, TimelineEvent } from './components/EventTimeline'
export { EventCard } from './components/EventCard'
export type { EventCardProps } from './components/EventCard'
export { EventSignpost } from './components/EventSignpost'
export type { EventSignpostProps } from './components/EventSignpost'

// Re-export tokens types for consumer convenience
export type {
  SectionSlug,
  UnitSlug,
  SectionConfig,
  UnitConfig,
} from '@73rd/tokens'
export { SECTIONS, getSectionConfig, getUnitConfig } from '@73rd/tokens'
