export interface IAddActivityCommand {
  moduleId?: number;
  activityType?: string;
  description?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
}
