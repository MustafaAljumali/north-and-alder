// Centralized Typed Image & Asset Manifest for NORTH & ALDER

import projectKitchenAfter from '../assets/images/project_kitchen_after_1786464286268.jpg';
import projectKitchenBefore from '../assets/images/project_kitchen_before_1786464306946.jpg';
import detailKitchen1 from '../assets/images/detail_kitchen_1_1786464537362.jpg';
import detailKitchen2 from '../assets/images/detail_kitchen_2_1786464552452.jpg';

import projectBathroomAfter from '../assets/images/project_bathroom_after_1786464329011.jpg';
import projectBathroomBefore from '../assets/images/project_bathroom_before_1786464344932.jpg';
import detailBathroom1 from '../assets/images/detail_bathroom_1_1786464568589.jpg';
import detailBathroom2 from '../assets/images/detail_bathroom_2_1786464581284.jpg';

import projectOutdoorAfter from '../assets/images/project_outdoor_after_1786464363508.jpg';
import projectOutdoorBefore from '../assets/images/project_outdoor_before_1786464377657.jpg';
import detailOutdoor1 from '../assets/images/detail_outdoor_1_1786464596331.jpg';
import detailOutdoor2 from '../assets/images/detail_outdoor_2_1786464608865.jpg';

import projectDeckAfter from '../assets/images/project_deck_after_1786464399438.jpg';
import projectDeckBefore from '../assets/images/project_deck_before_1786464414831.jpg';
import detailDeck1 from '../assets/images/detail_deck_1_1786464623044.jpg';
import detailDeck2 from '../assets/images/detail_deck_2_1786464638506.jpg';

import projectExteriorAfter from '../assets/images/project_exterior_after_1786464431684.jpg';
import projectExteriorBefore from '../assets/images/project_exterior_before_1786464449015.jpg';
import detailExterior1 from '../assets/images/detail_exterior_1_1786464653086.jpg';
import detailExterior2 from '../assets/images/detail_exterior_2_1786464667189.jpg';

import projectBasementAfter from '../assets/images/project_basement_after_1786464468670.jpg';
import projectBasementBefore from '../assets/images/project_basement_before_1786464484372.jpg';
import detailBasement1 from '../assets/images/detail_basement_1_1786464682909.jpg';
import detailBasement2 from '../assets/images/detail_basement_2_1786464697176.jpg';

import projectLandscapingAfter from '../assets/images/project_landscaping_after_1786464500444.jpg';
import projectLandscapingBefore from '../assets/images/project_landscaping_before_1786464514353.jpg';
import detailLandscaping1 from '../assets/images/detail_landscaping_1_1786464714608.jpg';
import detailLandscaping2 from '../assets/images/detail_landscaping_2_1786464726205.jpg';

export interface ProjectAssetManifest {
  projectId: string;
  category: string;
  title: string;
  before: string;
  after: string;
  main: string;
  gallery: string[];
  altBefore: string;
  altAfter: string;
}

export const projectAssets: Record<string, ProjectAssetManifest> = {
  'rosedale-heritage-kitchen': {
    projectId: 'rosedale-heritage-kitchen',
    category: 'Kitchen Remodeling',
    title: 'Rosedale Heritage Kitchen Transformation',
    before: projectKitchenBefore,
    after: projectKitchenAfter,
    main: projectKitchenAfter,
    gallery: [projectKitchenAfter, detailKitchen1, detailKitchen2],
    altBefore: 'Outdated 1990s dark oak kitchen before renovation showing laminate counters',
    altAfter: 'Modern luxury chef kitchen after renovation with Calacatta quartzite island and white oak cabinetry'
  },
  'calgary-custom-spa-ensuite': {
    projectId: 'calgary-custom-spa-ensuite',
    category: 'Bathroom Renovation',
    title: 'Calgary Custom Spa Ensuite',
    before: projectBathroomBefore,
    after: projectBathroomAfter,
    main: projectBathroomAfter,
    gallery: [projectBathroomAfter, detailBathroom1, detailBathroom2],
    altBefore: 'Dated acrylic shower tub combo bathroom before renovation',
    altAfter: 'Luxury spa ensuite bathroom with curbless glass shower, teak vanity, and stone tile'
  },
  'hill-country-outdoor-pavilion': {
    projectId: 'hill-country-outdoor-pavilion',
    category: 'Outdoor Living',
    title: 'Hill Country Outdoor Living Pavilion',
    before: projectOutdoorBefore,
    after: projectOutdoorAfter,
    main: projectOutdoorAfter,
    gallery: [projectOutdoorAfter, detailOutdoor1, detailOutdoor2],
    altBefore: 'Sloping grass yard with weathered concrete pad before renovation',
    altAfter: 'Timber frame outdoor living pavilion with chef kitchen and gas fire table'
  },
  'whistler-cliffside-timber-deck': {
    projectId: 'whistler-cliffside-timber-deck',
    category: 'Decks & Patios',
    title: 'Whistler Cliffside Composite Deck',
    before: projectDeckBefore,
    after: projectDeckAfter,
    main: projectDeckAfter,
    gallery: [projectDeckAfter, detailDeck1, detailDeck2],
    altBefore: 'Splintered weathered wooden deck before renovation',
    altAfter: 'Modern TimberTech composite deck with frameless glass railings and LED step lights'
  },
  'oakville-modern-architectural-facade': {
    projectId: 'oakville-modern-architectural-facade',
    category: 'Exterior Renovation',
    title: 'Oakville Modern Facade Transformation',
    before: projectExteriorBefore,
    after: projectExteriorAfter,
    main: projectExteriorAfter,
    gallery: [projectExteriorAfter, detailExterior1, detailExterior2],
    altBefore: 'Dated faded beige vinyl siding house facade before renovation',
    altAfter: 'Modern James Hardie slate board-and-batten siding house facade with cedar portico'
  },
  'cedar-park-subterranean-theater': {
    projectId: 'cedar-park-subterranean-theater',
    category: 'Basement Remodeling',
    title: 'Cedar Park Subterranean Cinema & Lounge',
    before: projectBasementBefore,
    after: projectBasementAfter,
    main: projectBasementAfter,
    gallery: [projectBasementAfter, detailBasement1, detailBasement2],
    altBefore: 'Raw unfinished concrete basement with bare bulb before renovation',
    altAfter: 'Luxury finished basement with home theater, wet bar, and acoustic paneling'
  },
  'highland-park-botanical-estate': {
    projectId: 'highland-park-botanical-estate',
    category: 'Landscaping',
    title: 'Highland Park Botanical Terraced Estate',
    before: projectLandscapingBefore,
    after: projectLandscapingAfter,
    main: projectLandscapingAfter,
    gallery: [projectLandscapingAfter, detailLandscaping1, detailLandscaping2],
    altBefore: 'Eroding unkept sloped dirt yard before landscaping',
    altAfter: 'Terraced limestone retaining walls with perennial garden beds and LED lighting'
  }
};
