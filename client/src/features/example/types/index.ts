import { BaseEntity } from '@/types/api';

// Define your feature's types here.
// Extend BaseEntity for any Mongoose-backed resource.

export type Example = BaseEntity & {
  title: string;
  body: string;
};
