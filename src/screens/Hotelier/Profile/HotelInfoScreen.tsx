import React, {useCallback, useMemo} from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Switch,
  FlatList,
  Alert,
} from 'react-native';
import {Formik} from 'formik';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import * as Yup from 'yup';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import FloatingDropdown from '../../../components/Hotelier/FloatingDropdown';
import {
  PROPERTY_TYPES,
  COMMISSION_RATES,
  DESIGNATIONS,
} from '../../../utils/constants';
import {setPropertyInfo} from '../../../store/dashboard/propertyInfoSlice';
import {RootState} from '../../../store/dashboard/store';
import {debounce} from '../../../utils/debounce';
import {styles} from './styles';
import CustomHeader from '../../../components/Hotelier/CustomHeader';
import {submitPropertyInfo} from '../../../api/hotelOnboardingApi';
import {formDataBuilder} from '../../../utils/formDataBuilder';
import {setProgress} from '../../../store/dashboard/onboardingSlice';
import {calculateFormProgress} from '../../../utils/formProgress';
import {launchImageLibrary} from 'react-native-image-picker';

const hotelSchema = Yup.object().shape({
  hotelName: Yup.string().required('Hotel name is required'),
  address: Yup.object().shape({
    line1: Yup.string().required('Address Line 1 required'),
    line2: Yup.string(),
    pincode: Yup.string().required('Pincode required'),
    country: Yup.string().required('Country required'),
    state: Yup.string().required('State required'),
    city: Yup.string().required('City required'),
  }),
  propertyType: Yup.string().required('Property type required'),
  relationship: Yup.string().required('Relationship required'),
  inventoryCount: Yup.string().required('Inventory count required'),
  commissionRate: Yup.string().required('Commission rate required'),
  isOnLease: Yup.boolean(),
  registerOnOTAs: Yup.boolean(),
  agreeToTerms: Yup.boolean(),
  videos: Yup.array().min(1, 'At least one video is required'),
});

const HotelInfoScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const hotel = useSelector((state: RootState) => state.propertyInfo);
  const personal = useSelector((state: RootState) => state.personalInfo);
  const propertyTypesDropdown = useMemo(
    () => PROPERTY_TYPES.map(item => ({label: item, value: item})),
    [],
  );

  const commisionRatesDropdown = useMemo(
    () => COMMISSION_RATES.map(item => ({label: item, value: item})),
    [],
  );

  const propertyRelationshipsDropdown = useMemo(
    () => DESIGNATIONS.map(item => ({label: item, value: item})),
    [],
  );

  const debouncedSave = useCallback(
    debounce(values => dispatch(setPropertyInfo(values)), 500),
    [],
  );

  const pickVideos = (setFieldValue, values) => {
    const options = {
      mediaType: 'video',
      videoQuality: 'medium',
      selectionLimit: 5,
    };
    launchImageLibrary(options, response => {
      if (response.didCancel) {
        console.log('User canceled video picker');
      } else if (response.errorMessage) {
        console.log('Videopicker error : ', response.errorMessage);
        Alert.alert('Error', 'Failed to pick video. Please try again.');
      } else if (response.assets && response.assets.length > 0) {
        const newVideos = response.assets.map(asset => ({
          uri: asset.uri,
          type: asset.type,
          name: asset.fileName || `video_${Date.now()}.mp4`,
          size: asset.fileSize,
          duration: asset.duration,
        }));

        const updatedVideos = [...(values.videos || []), ...newVideos];
        const updatedValues = {...values, videos: updatedVideos};

        setFieldValue('videos', updatedVideos);
        debouncedSave(updatedValues);
        const requiredField = [
          'hotelName',
          'address',
          'propertyType',
          'relationship',
          'isOnLease',
          'inventoryCount',
          'registerOnOTAs',
          'commissionRate',
          'videos',
        ];
        const percentage = calculateFormProgress(updatedValues, requiredField);
        dispatch(setProgress({section: 'property', value: percentage}));
      }
    });
  };

  const removeVideo = (index, setFieldValue, values) => {
    const updatedVideos = values.videos.filter((_, i) => i !== index);
    const updatedValues = {...values, videos: updatedVideos};

    setFieldValue('videos', updatedVideos);
    debouncedSave(updatedValues);

    const requiredField = [
      'hotelName',
      'address',
      'propertyType',
      'relationship',
      'isOnLease',
      'inventoryCount',
      'registerOnOTAs',
      'commissionRate',
      'videos',
    ];
    const percentage = calculateFormProgress(updatedValues, requiredField);
    dispatch(setProgress({section: 'property', value: percentage}));
  };

  const VideoItem = ({item, index, onRemove}) => (
    <View style={styles.videoItem}>
      <View style={styles.videoPreview}>
        <FontAwesome5Icon name="play-circle" size={50} color="#007AFF" />
        <Text style={styles.videoName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.videoDetails}>
          {item.duration ? `${Math.round(item.duration)}s` : ''} •{' '}
          {item.size ? `${Math.round(item.size / 1024)}KB` : ''}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.removeVideoBtn}
        onPress={() => onRemove(index)}>
        <FontAwesome5Icon name="times" size={16} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );

  return (
    <>
      <CustomHeader
        title="Property Information"
        showBack
        customBackScreen="Onboarding"
      />
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}>
          <Formik
            initialValues={hotel}
            validationSchema={hotelSchema}
            onSubmit={async values => {
              dispatch(setPropertyInfo(values));
              const percentage = 100;
              dispatch(setProgress({section: 'property', value: percentage}));
              const formData = formDataBuilder(personal, {...values});
              try {
                await submitPropertyInfo(formData);
                navigation.navigate('Onboarding');
              } catch (error) {
                console.error(`Submission Failed ${error}`);
              }
            }}>
            {({
              handleChange,
              handleSubmit,
              setFieldValue,
              values,
              errors,
              touched,
            }) => {
              const handleAutoSave = (field: string) => (text: string) => {
                const updated = {
                  ...values,
                  [field]: text,
                };
                debouncedSave(updated);
                const requiredField = [
                  'hotelName',
                  'address',
                  'propertyType',
                  'relationship',
                  'isOnLease',
                  'inventoryCount',
                  'registerOnOTAs',
                  'commissionRate',
                  'videos',
                ];
                const percentage = calculateFormProgress(
                  updated,
                  requiredField,
                );
                console.log(percentage);
                dispatch(
                  setProgress({
                    section: 'property',
                    value: percentage,
                  }),
                );
                handleChange(field)(text);
              };

              const handleSwitchChange =
                (field: string) => (value: boolean) => {
                  const updated = {...values, [field]: value};
                  debouncedSave(updated);
                  setFieldValue(field, value);
                };

              return (
                <>
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Hotel Name</Text>
                    <FormField
                      icon="hotel"
                      placeholder="Enter Hotel Name"
                      value={values.hotelName}
                      onChangeText={handleAutoSave('hotelName')}
                      error={touched.hotelName && errors.hotelName}
                    />
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Property Location</Text>
                    <FormField
                      icon="location-arrow"
                      placeholder="House/Building/Apartment No."
                      value={values.address.line1}
                      onChangeText={handleAutoSave('address.line1')}
                      error={touched.address?.line1 && errors.address?.line1}
                    />
                    <FormField
                      icon=""
                      placeholder="Locality/Area/Street/Sector"
                      value={values.address.line2}
                      onChangeText={handleAutoSave('address.line2')}
                      error={touched.address?.line2 && errors.address?.line2}
                    />
                    <FormField
                      icon=""
                      placeholder="City"
                      value={values.address.city}
                      onChangeText={handleAutoSave('address.city')}
                      error={touched.address?.city && errors.address?.city}
                    />
                    <FormField
                      icon=""
                      placeholder="Pincode"
                      value={values.address.pincode}
                      onChangeText={handleAutoSave('address.pincode')}
                      error={
                        touched.address?.pincode && errors.address?.pincode
                      }
                    />
                    <FormField
                      icon=""
                      placeholder="State"
                      value={values.address.state}
                      onChangeText={handleAutoSave('address.state')}
                      error={touched.address?.country && errors.address?.state}
                    />
                    <FormField
                      icon=""
                      placeholder="Country"
                      value={values.address.country}
                      onChangeText={handleAutoSave('address.country')}
                      error={
                        touched.address?.country && errors.address?.country
                      }
                    />

                    {/* <View style={styles.agreementContainer}>
                      <TouchableOpacity
                        style={styles.agreementCheckbox}
                        onPress={() => {
                          const newValue =  !values.agreeToTerms;
                          debouncedSave({...values, agreeToTerms: newValue});
                          setFieldValue('agreeToTerms', !values.agreeToTerms)
                        }}
                      >
                        {values.agreeToTerms && (
                          <FontAwesome5Icon name="check" size={12} color="#007AFF" />
                        )}
                      </TouchableOpacity>
                      <Text style={styles.agreementText}>I Agree to the terms and conditions and confirm the address provided here is as per the registration or lease document.</Text>
                    </View> */}
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Property Type</Text>
                    <View>
                      <FloatingDropdown
                        label="enter property type"
                        icon="home"
                        value={values.propertyType || ''}
                        onValueChange={handleAutoSave('propertyType')}
                        items={propertyTypesDropdown}
                        error={touched.propertyType && errors.propertyType}
                        searchable
                      />
                    </View>
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                      Property Relationship
                    </Text>
                    <View>
                      <FloatingDropdown
                        label="enter property relationship"
                        icon="users"
                        value={values.relationship || ''}
                        onValueChange={handleAutoSave('relationship')}
                        items={propertyRelationshipsDropdown}
                        error={touched.relationship && errors.relationship}
                      />
                    </View>
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Property On Lease</Text>
                    <View style={styles.switchContainer}>
                      <FontAwesome5Icon
                        name="file-contract"
                        size={24}
                        color="#666"
                        style={styles.switchIcon}
                      />
                      <View style={styles.switchRow}>
                        <Switch
                          value={values.isOnLease}
                          onValueChange={handleSwitchChange('isOnLease')}
                          trackColor={{false: '#E5E5E5', true: '#007AFF'}}
                          thumbColor={values.isOnLease ? '#fff' : '#f4f3f4'}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                      Total Number of Inventories/Rooms in Hotel
                    </Text>
                    <FormField
                      icon="bed"
                      placeholder="Total Number of Inventories/Rooms"
                      value={values.inventoryCount}
                      onChangeText={handleAutoSave('inventoryCount')}
                      error={touched.inventoryCount && errors.inventoryCount}
                    />
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Register on OTA's</Text>
                    <View style={styles.switchContainer}>
                      <FontAwesome5Icon
                        name="globe"
                        size={24}
                        color="#666"
                        style={styles.switchIcon}
                      />
                      <View style={styles.switchRow}>
                        <Switch
                          value={values.registerOnOTAs}
                          onValueChange={handleSwitchChange('registerOnOTAs')}
                          trackColor={{false: '#E5E5E5', true: '#007AFF'}}
                          thumbColor={values.isOnLease ? '#fff' : '#f4f3f4'}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                      Commission Paid to OTA's
                    </Text>
                    <View>
                      <FloatingDropdown
                        label="commission rate"
                        icon="percent"
                        value={values.commissionRate || ''}
                        onValueChange={handleAutoSave('commissionRate')}
                        items={commisionRatesDropdown}
                        error={touched.commissionRate && errors.commissionRate}
                      />
                    </View>
                  </View>

                  {/* <Text style={styles.sectionTitle}>Hotel Introductory Videos</Text> */}
                  {errors.videos && touched.videos && (
                    <Text style={styles.errorText}>{errors.videos}</Text>
                  )}
                  <TouchableOpacity
                    style={styles.uploadBtnVideo}
                    onPress={() => pickVideos(setFieldValue, values)}>
                    <FontAwesome5Icon name="video" size={24} color="#fff" />
                    <Text style={styles.uploadBtnTextVideo}>
                      Add Hotel Videos
                    </Text>
                    <Text style={styles.uploadBtnSubtext}>
                      Upload videos to showcase your property
                    </Text>
                  </TouchableOpacity>
                  {values.videos && values.videos.length > 0 && (
                    <View style={styles.videosContainer}>
                      <Text style={styles.videosCount}>
                        {values.videos.length} video
                        {values.videos.length > 1 ? 's' : ''} selected
                      </Text>
                      <FlatList
                        data={values.videos}
                        keyExtractor={(item, index) => `${item.uri}_${index}`}
                        renderItem={({item, index}) => (
                          <VideoItem
                            item={item}
                            index={index}
                            onRemove={idx =>
                              removeVideo(idx, setFieldValue, values)
                            }
                          />
                        )}
                        scrollEnabled={false}
                      />
                    </View>
                  )}

                  <View style={styles.submitSection}>
                    <TouchableOpacity
                      style={styles.submitBtn}
                      onPress={handleSubmit}>
                      <Text style={styles.submitText}>Submit</Text>
                    </TouchableOpacity>
                  </View>
                </>
              );
            }}
          </Formik>
        </ScrollView>
      </View>
    </>
  );
};

const FormField = ({
  icon,
  error,
  style,
  ...props
}: {
  icon?: string;
  error?: string | false;
  style?: any;
  [key: string]: any;
}) => (
  <View style={styles.feildContainer}>
    <View style={[styles.inputContainer, style]}>
      {icon && (
        <FontAwesome5Icon
          name={icon}
          size={16}
          color="#666"
          style={styles.inputIcon}
        />
      )}
      <TextInput
        style={[
          styles.input,
          icon ? styles.inputWithIcon : styles.inputWithoutIcon,
        ]}
        placeholderTextColor="#999"
        {...props}
      />
    </View>
    {error && <Text style={styles.errorText}>{error}</Text>}
  </View>
);

export default HotelInfoScreen;
