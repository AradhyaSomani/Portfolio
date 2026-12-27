import type { ComponentType } from "react";
import type { PreviewId } from "@/content/projects";
import { BillPreview } from "./BillPreview";
import { DefectPreview } from "./DefectPreview";
import { FinderPreview } from "./FinderPreview";
import { FloodPreview } from "./FloodPreview";
import { HedgePreview } from "./HedgePreview";
import { PitchPreview } from "./PitchPreview";
import { RolesPreview } from "./RolesPreview";
import { SalePreview } from "./SalePreview";
import { ScansPreview } from "./ScansPreview";
import { SeatPreview } from "./SeatPreview";
import { TonePreview } from "./TonePreview";

/** To add a preview, write a component here and name it in `PreviewId`. */
export const previews: Record<PreviewId, ComponentType<{ detail?: boolean }>> = {
  sale: SalePreview,
  hedge: HedgePreview,
  defect: DefectPreview,
  seats: SeatPreview,
  flood: FloodPreview,
  bill: BillPreview,
  roles: RolesPreview,
  scans: ScansPreview,
  pitch: PitchPreview,
  tone: TonePreview,
  finder: FinderPreview,
};
