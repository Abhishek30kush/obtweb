// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// User Types
export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other';
  height?: number;
  weight?: number;
  role: 'user' | 'doctor' | 'admin';
  medicalHistory: {
    diabetes: boolean;
    hypertension: boolean;
    heartDisease: boolean;
    otherConditions: string[];
  };
  lifestyle: {
    smoking: boolean;
    alcohol: boolean;
    exerciseFrequency: 'never' | 'rarely' | 'sometimes' | 'regularly' | 'daily';
    dietType: 'vegetarian' | 'non-vegetarian' | 'vegan' | 'mixed';
  };
  assessmentResults: string[];
  dietPlans: string[];
  orders: string[];
  subscriptions: string[];
  isActive: boolean;
  lastLogin?: Date;
  profilePicture?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Assessment Types
export interface Assessment {
  _id: string;
  user: string;
  responses: {
    personalInfo: {
      age: number;
      height: number;
      weight: number;
      gender: string;
    };
    medicalHistory: {
      diabetes: boolean;
      hypertension: boolean;
      heartDisease: boolean;
      familyHistory: boolean;
      medications: string;
    };
    lifestyle: {
      smoking: boolean;
      alcohol: boolean;
      physicalActivity: string;
      dietType: string;
      sleepHours: number;
    };
    symptoms: {
      frequentUrination: boolean;
      excessiveThirst: boolean;
      unexplainedWeightLoss: boolean;
      increasedHunger: boolean;
      fatigue: boolean;
      slowHealing: boolean;
      blurredVision: boolean;
      tingling: boolean;
    };
    goals: {
      weightLoss: boolean;
      diabetesManagement: boolean;
      generalHealth: boolean;
    };
  };
  calculatedResults: {
    bmi: number;
    obesityRisk: {
      level: 'low' | 'overweight' | 'obese' | 'severely_obese';
      score: number;
      recommendations: string[];
    };
    diabetesRisk: {
      level: 'low' | 'low_moderate' | 'moderate' | 'high';
      score: number;
      recommendations: string[];
    };
    overallHealthScore: number;
    recommendations: string[];
  };
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Diet Plan Types
export interface MealItem {
  name: string;
  quantity: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface Meal {
  type: 'breakfast' | 'mid_morning_snack' | 'lunch' | 'evening_snack' | 'dinner' | 'bedtime_snack';
  time: string;
  items: MealItem[];
  totalCalories: number;
  totalMacros: {
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
  instructions: string[];
  alternatives: Array<{
    name: string;
    quantity: string;
    calories: number;
  }>;
}

export interface DietPlan {
  _id: string;
  user: string;
  assessment?: string;
  name: string;
  description: string;
  duration: number;
  dailyCalorieTarget: number;
  macroTargets: {
    protein: number;
    carbs: number;
    fat: number;
  };
  preferences: {
    dietType: string;
    allergies: string[];
    dislikedFoods: string[];
    preferredCuisines: string[];
    mealFrequency: number;
  };
  weeklyPlan: Array<{
    day: number;
    date?: Date;
    meals: Meal[];
    dailyTotals: {
      calories: number;
      protein: number;
      carbs: number;
      fat: number;
      fiber: number;
    };
    waterIntake: number;
    exercise: string;
  }>;
  foodsToAvoid: Array<{
    category: string;
    items: string[];
    reason: string;
  }>;
  foodsToInclude: Array<{
    category: string;
    items: string[];
    benefits: string;
  }>;
  nutritionalGoals: {
    weightLoss: boolean;
    diabetesManagement: boolean;
    bloodSugarControl: boolean;
    heartHealth: boolean;
  };
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  progress: {
    currentDay: number;
    completedDays: number;
    adherenceRate: number;
  };
  aiGenerated: boolean;
  customizationNotes: string[];
  createdBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Product Types
export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  subcategory?: string;
  brand?: string;
  images: string[];
  stock: number;
  isActive: boolean;
  featured: boolean;
  tags: string[];
  specifications: Record<string, any>;
  benefits: string[];
  usage: string;
  sideEffects?: string[];
  contraindications?: string[];
  rating: number;
  reviewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Order Types
export interface OrderItem {
  product: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  _id: string;
  user: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  paymentMethod: string;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone: string;
  };
  trackingNumber?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Subscription Types
export interface Subscription {
  _id: string;
  user: string;
  plan: string;
  status: 'active' | 'inactive' | 'cancelled' | 'expired';
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
  paymentMethod: string;
  createdAt: Date;
  updatedAt: Date;
}

// Form Types
export interface AssessmentFormData {
  personalInfo: {
    age: string;
    height: string;
    weight: string;
    gender: string;
  };
  medicalHistory: {
    diabetes: string;
    hypertension: string;
    heartDisease: string;
    familyHistory: string;
    medications: string;
  };
  lifestyle: {
    smoking: string;
    alcohol: string;
    physicalActivity: string;
    dietType: string;
    sleepHours: string;
  };
  symptoms: {
    frequentUrination: string;
    excessiveThirst: string;
    unexplainedWeightLoss: string;
    increasedHunger: string;
    fatigue: string;
    slowHealing: string;
    blurredVision: string;
    tingling: string;
  };
  goals: {
    weightLoss: string;
    diabetesManagement: string;
    generalHealth: string;
  };
}

// Component Props Types
export interface NavbarProps {
  user?: User;
  onLogout?: () => void;
}

export interface AssessmentFormProps {
  onComplete: (data: AssessmentFormData) => void;
  initialData?: Partial<AssessmentFormData>;
}

export interface AssessmentResultsProps {
  results: Assessment['calculatedResults'];
  assessmentData: AssessmentFormData;
  onStartOver: () => void;
}

// API Parameter Types
export interface ProductFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface UserFilters {
  page?: number;
  limit?: number;
  role?: string;
  isActive?: boolean;
}

export interface OrderFilters {
  page?: number;
  limit?: number;
  status?: string;
  paymentStatus?: string;
}
