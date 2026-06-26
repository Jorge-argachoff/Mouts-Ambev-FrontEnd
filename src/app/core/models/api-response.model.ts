export interface ValidationErrorDetail {
  propertyName: string;
  errorMessage: string;
}

export interface ApiResponse<T = void> {
  success: boolean;
  message: string;
  errors?: ValidationErrorDetail[];
  data?: T;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  currentPage: number;
  totalPages: number;
  totalCount: number;
}
