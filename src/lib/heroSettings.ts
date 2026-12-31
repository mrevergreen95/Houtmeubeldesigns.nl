import {company as site} from './data';
export {services} from './data';
export type Branch = 'elektra' | 'dak' | 'kozijnen';
export interface IntakeSettings {
  siteMode: 'demo' | 'full';
  leadFormMode: 'standard' | 'configurator' | 'both';
  defaultLeadForm: 'standard' | 'configurator';
  activeConfigurators: Branch[];
  defaultConfigurator: Branch;
  showConfiguratorToggle: boolean;
  showPrices: boolean;
  showEmergency: boolean;
  showSavingsCheck: boolean;
  activeSavingsChecks: string[];
}
export const settings: IntakeSettings = {
  siteMode: 'demo',
  leadFormMode: 'both',
  defaultLeadForm: 'standard',
  activeConfigurators: ['elektra','dak','kozijnen'],
  defaultConfigurator: 'elektra',
  showConfiguratorToggle: true,
  showPrices: false,
  showEmergency: true,
  showSavingsCheck: true,
  activeSavingsChecks: ['laadpaal','batterij','zonnepanelen','dak','glas'],
};
const ids = [...new Set(settings.activeConfigurators)];
export const first = ids.includes(settings.defaultConfigurator) ? settings.defaultConfigurator : ids[0];
export const enabled = settings.leadFormMode==='standard' ? [] : settings.showConfiguratorToggle ? ids : [first];
if(settings.leadFormMode!=='standard' && (!first || ids.some(id=>!['elektra','dak','kozijnen'].includes(id)))) throw Error('Kies minstens één geldige configurator');
export const company = {...site, showConfiguratorPrices:settings.showPrices,
  liveLeadsEnabled: settings.siteMode==='full' && site.liveLeadsEnabled};
