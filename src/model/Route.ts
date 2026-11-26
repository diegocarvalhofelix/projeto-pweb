// ------------------------------------------------------
// ENUMS
// ------------------------------------------------------

export type Shift = "MORNING" | "AFTERNOON" | "NIGHT" | "FULL_TIME";

export type VehicleType = "BUS" | "MICROBUS" | "VAN" | "BOAT" | "OTHER";

export type VehicleStatus = "ACTIVE" | "MAINTENANCE" | "INACTIVE";

// ------------------------------------------------------
// RELACIONAMENTOS DE ROUTE
// ------------------------------------------------------

export type Vehicle = {
  id: string;
  licensePlate: string;
  type: VehicleType;
  capacity: number;
  avgKmPerLiter?: number | null;
  status: VehicleStatus;
  createdAt: Date;
  updatedAt: Date;
};

export type Driver = {
  id: string;
  cpf: string;
  name: string;
  cnhNumber: string;
  cnhCategory: string;
  phone?: string | null;
  isMonitor: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type Student = {
  id: string;
  registrationNumber?: string | null;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  shift: Shift;
  hasSpecialNeeds: boolean;
  specialNeedsDetails?: string | null;
  schoolId: string;
  stopPointId?: string | null;
  routeId?: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type RouteStop = {
  id: string;
  sequence: number;
  stopType: "EMBARQUE" | "DESEMBARQUE" | string;
  routeId: string;
  stopPointId?: string | null;
  schoolId?: string | null;
};

export type RouteCost = {
  id: string;
  fuelPricePerLiter: number;
  maintenanceCostPerKm?: number | null;
  monthlyDistanceKm: number;
  estimatedMonthlyCost: number;
  routeId: string;
  updatedAt: Date;
};

// ------------------------------------------------------
// TABELA PRINCIPAL: ROUTE
// ------------------------------------------------------

export type Route = {
  id: string;
  code: string; // Ex: ROTA-001
  name: string;
  totalDistanceKm: number; // Distância total percorrida (ida e volta)
  estimatedTimeMin: number; // Tempo estimado do percurso em minutos
  shift: Shift;
  createdAt: Date;
  updatedAt: Date;

  // Chaves estrangeiras
  vehicleId?: string | null;
  driverId?: string | null;
  monitorId?: string | null;

  // Relacionamentos
  vehicle?: Vehicle | null;
  driver?: Driver | null;
  monitor?: Driver | null;
  students?: Student[];
  routeStops?: RouteStop[];
  cost?: RouteCost | null;
};

// Tipos auxiliares para formulários e requisições
export type CreateRouteInput = Omit<
  Route,
  | "id"
  | "createdAt"
  | "updatedAt"
  | "vehicle"
  | "driver"
  | "monitor"
  | "students"
  | "routeStops"
  | "cost"
>;

export type UpdateRouteInput = Partial<CreateRouteInput>;
