export interface MongoDocument {
  _id: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CrmClient extends MongoDocument {
  name: string;
  email?: string;
  phone?: string;
  country?: string;
  address?: string;
  metadata?: Record<string, any>;
}
