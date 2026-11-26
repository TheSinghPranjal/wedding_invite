import type { ComponentType } from 'react';
import type { CardLayout } from '../../../cards/types';
import type { LayoutProps } from './parts';
import Classic from './Classic';
import Arch from './Arch';
import PhotoTop from './PhotoTop';
import PhotoFull from './PhotoFull';
import Monogram from './Monogram';
import Editorial from './Editorial';
import Ticket from './Ticket';
import Calendar from './Calendar';
import Polaroid from './Polaroid';
import Itinerary from './Itinerary';

export const cardLayouts: Record<CardLayout, ComponentType<LayoutProps>> = {
  classic: Classic,
  arch: Arch,
  photoTop: PhotoTop,
  photoFull: PhotoFull,
  monogram: Monogram,
  editorial: Editorial,
  ticket: Ticket,
  calendar: Calendar,
  polaroid: Polaroid,
  itinerary: Itinerary,
};
