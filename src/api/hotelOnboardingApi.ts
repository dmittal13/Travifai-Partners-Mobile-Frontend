import api from './axiosConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AmenitiesState} from '../store/dashboard/amenitiesSlice';

export const submitPropertyInfo = async (formData: FormData) => {
  try {
    const token = await AsyncStorage.getItem('@travifai_token');

    if (!token) {
      throw new Error('User is not authenticated. Token missing.');
    }

    const response = await api.post('/api/api/property/info', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`,
      },
    });

    const userID = response.data.data.id;
    console.log(userID);
    return response.data;
  } catch (error: any) {
    console.error(
      'Property info submission failed:',
      error.response?.data || error.message,
    );
    throw error;
  }
};

export const submitRoomType = async (formData: FormData) => {
  try {
    const token = await AsyncStorage.getItem('@travifai_token');

    if (!token) {
      throw new Error('No auth token found. Please login again.');
    }

    const response = await api.post('/api/api/property/rooms', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.error(
      'Error submitting room type:',
      error.response?.data || error.message,
    );

    // Optionally throw or handle more gracefully
    throw new Error(
      error.response?.data?.message || 'Failed to submit room type',
    );
  }
};

export const submitConnectivityInfo = async (payload: {
  channelManagerUsed: boolean;
  connectedWithTravelAgency: boolean;
  channelManagerName: string;
  travelAgencyName: string;
  travelAgencyContact : string;
}) => {
  try {
    const token = await AsyncStorage.getItem('@travifai_token');

    if (!token) {
      throw new Error('Auth token not found');
    }
    const response = await api.post('/api/api/property/connectivity', payload, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error: any) {
    console.error(
      'Error submitting connectivity info:',
      error?.response?.data || error.message,
    );
    throw error;
  }
};

export const submitPropertyUsp = async (payload: {
  ageOfProperty: number;
  historicalEvent: boolean;
  description: string;
  propertyOwnerDescription: string;
  nearbyPlaces: string[];
}) => {
  try {
    const token = await AsyncStorage.getItem('@travifai_token');

    if (!token) {
      throw new Error('Authentication token not found');
    }

    const response = await api.post('/api/api/property/usp', payload, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error: any) {
    console.error(
      'Error submitting property USP:',
      error?.response?.data || error.message,
    );
    throw error;
  }
};

export const submitAmenities = async (amenities: AmenitiesState) => {
  try {
    const token = await AsyncStorage.getItem('@travifai_token');
    if (!token) throw new Error('No auth token found');

    // Transform your Redux state to the expected API payload
    const payload = {
      mandatory: Object.keys(amenities.MANDATORY),
      basicFacilities: Object.keys(amenities.BASIC),
      generalServices: Object.keys(amenities.GENERAL),
      outdoorActivities: Object.keys(amenities.OUTDOOR),
      commonAreas: Object.keys(amenities.COMMON_AREAS),
      foodAndDrink: Object.keys(amenities.FOOD),
      healthWellness: Object.keys(amenities.HEALTH),
      businessCenter: Object.keys(amenities.BUSINESS),
      beautyAndSpa: Object.keys(amenities.BEAUTY_SPA),
    };
    const response = await api.post('/api/api/property/amenities', payload, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error: any) {
    console.error(
      'Error submitting amenities:',
      error?.response?.data || error.message,
    );
    throw error;
  }
};

export const uploadPropertyDocument = async (
  category: string,
  file: {
    uri: string;
    name: string;
    type: string;
  },
) => {
  try {
    const token = await AsyncStorage.getItem('@travifai_token');

    if (!token) {
      throw new Error('Unauthorized: No token found');
    }

    const formData = new FormData();
    formData.append('category', category);
    formData.append('file', {
      uri: file.uri,
      name: file.name,
      type: file.type,
    } as any);
    for (const form in formData) {
      console.log(form);
    }
    const response = await api.post('/api/api/property/documents', formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  } catch (error: any) {
    console.error('Document upload error:', error);
    if (error.response) {
      throw new Error(
        `Upload failed (${error.response.status}): ${
          error.response.data.message || 'Unknown error'
        }`,
      );
    }
    throw new Error('Document upload failed');
  }
};

export const submitPropertyRules = async (rules: {
  coupleRule: string;
  guestRule: string;
  otherRule: string;
  petRule: string;
  checkInTime: string;
  checkOutTime: string;
}) => {
  try {
    const token = await AsyncStorage.getItem('@travifai_token');
    if (!token) throw new Error('Unauthorized: No token found');

    const payload = {
      coupleRule: rules.coupleRule,
      guestRule: rules.guestRule,
      otherRule: rules.otherRule,
      petRule: rules.petRule,
      checkInTime: rules.checkInTime,
      checkOutTime: rules.checkOutTime,
    };
    const response = await api.post('/api/api/property/rules', payload, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    return response.data;
  } catch (error: any) {
    console.error('Rules and regulations save failed:', error?.response?.data || error.message);
  }
};
