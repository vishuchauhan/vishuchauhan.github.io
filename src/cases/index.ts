import type { ComponentType } from 'react'
import IndustrialManufacturer from './IndustrialManufacturer'
import AviLux from './AviLux'
import AuguryGTM from './AuguryGTM'
import OmniPart from './OmniPart'
import ShiftSense from './ShiftSense'
import ReorderAutopilot from './ReorderAutopilot'
import OilMarket from './OilMarket'
import CampusAtlas from './CampusAtlas'
import BodyStory from './BodyStory'
import IllinoisWarehouse from './IllinoisWarehouse'
import AutomotivePM from './AutomotivePM'
import { CapexAlpha, MicrostructureVeto, ExpiryGamma, SupplyChainGNN, RegimesOptions } from './Research'

export const caseBodies: Record<string, ComponentType> = {
  'ibc-industrial-manufacturer': IndustrialManufacturer,
  'avilux-drone-delivery': AviLux,
  'augury-india-gtm': AuguryGTM,
  'omnipart-recon': OmniPart,
  shiftsense: ShiftSense,
  'reorder-autopilot': ReorderAutopilot,
  'oil-market-beauty-contest': OilMarket,
  'automotive-predictive-maintenance': AutomotivePM,
  'illinois-economic-warehouse': IllinoisWarehouse,
  campusatlas: CampusAtlas,
  bodystory: BodyStory,
  'capex-alpha': CapexAlpha,
  'microstructure-veto': MicrostructureVeto,
  'expiry-gamma-field': ExpiryGamma,
  'supply-chain-gnn': SupplyChainGNN,
  'market-regimes-options': RegimesOptions,
}
