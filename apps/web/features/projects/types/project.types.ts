export interface ProjectAgent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}


export interface ProjectProperty {
  id: string;
  title: string;
  price: number;
  type: string;
  status: string;
}


export interface Project {

  id: string;

  name: string;

  description?: string;

  location?: string;

  developerName?: string;


  totalUnits?: number;

  availableUnits?: number;


  totalArea?: number;


  priceRangeMin?: number;

  priceRangeMax?: number;


  reraNumber?: string;

  reraApproved?: boolean;


  launchDate?: string;

  completionDate?: string;


  brochureUrl?: string;

  walkthroughUrl?: string;

  projectStatus?: string;

  projectType?: string;


  amenities?: string[];

  images?: string[];


  agent?: ProjectAgent;


  properties?: ProjectProperty[];


  createdAt?: string;

  updatedAt?: string;

}



export interface CreateProjectPayload {

  latitude?: number;

  longitude?: number;


  name: string;

  description?: string;

  location?: string;

  developerName?: string;


  totalUnits?: number;

  availableUnits?: number;


  totalArea?: number;


  priceRangeMin?: number;

  priceRangeMax?: number;


  reraNumber?: string;

  reraApproved?: boolean;


  launchDate?: string;

  completionDate?: string;


  brochureUrl?: string;

  walkthroughUrl?: string;

  projectStatus?: string;

  projectType?: string;


  amenities?: string[];

  images?: string[];

}