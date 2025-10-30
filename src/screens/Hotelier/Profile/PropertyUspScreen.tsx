import React, {useCallback} from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {Formik} from 'formik';
import * as Yup from 'yup';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import {setUspInfo} from '../../../store/dashboard/uspSlice';
import {RootState} from '../../../store/dashboard/store';
import {debounce} from '../../../utils/debounce';
import {styles} from './styles';
import CustomHeader from '../../../components/Hotelier/CustomHeader';
import {submitPropertyUsp} from '../../../api/hotelOnboardingApi';
import {Switch} from 'react-native-gesture-handler';
import {setProgress} from '../../../store/dashboard/onboardingSlice';
import {calculateFormProgress} from '../../../utils/formProgress';

const validationSchema = Yup.object().shape({
  propertyAge: Yup.number().required(),
  historicalEvent: Yup.boolean(),
  description: Yup.string(),
  ownerDescription: Yup.string(),
  nearbyPlaces: Yup.string(),
});

const PropertyUspScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const usp = useSelector((state: RootState) => state.usp);

  const debouncedSave = useCallback(
    debounce(values => dispatch(setUspInfo(values)), 500),
    [],
  );
  return (
    <>
      <CustomHeader
        title="Property USP"
        showBack
        customBackScreen="Onboarding"
      />
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Formik
            initialValues={usp}
            validationSchema={validationSchema}
            onSubmit={async values => {
              dispatch(setUspInfo(values));
              const percentage = 100;
              dispatch(
                setProgress({
                  section: 'usp',
                  value: percentage,
                }),
              );
              try {
                await submitPropertyUsp({
                  ageOfProperty: values.propertyAge,
                  historicalEvent: values.historicalEvent,
                  description: values.description,
                  propertyOwnerDescription: values.ownerDescription,
                  nearbyPlaces: values.nearbyPlaces
                    .split(',')
                    .map(place => place.trim())
                    .filter(place => place.length > 0),
                });
                navigation.navigate('Onboarding');
              } catch (error) {
                console.log(`API Error ${error}`);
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
                const updated = {...values, [field]: text};
                debouncedSave(updated);
                const requiredField = ['propertyAge'];
                const percentage = calculateFormProgress(
                  updated,
                  requiredField,
                );
                dispatch(
                  setProgress({
                    section: 'usp',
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
                    <Text style={styles.sectionTitle}>Age of Property</Text>
                    <FormField
                      icon="calendar-alt"
                      placeholder="Age of the property"
                      value={values.propertyAge}
                      onChangeText={handleAutoSave('propertyAge')}
                      error={touched.propertyAge && errors.propertyAge}
                    />
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                      Any Historical Event or News about the Location
                    </Text>
                    <View style={styles.switchContainer}>
                      <FontAwesome5Icon
                        name="newspaper"
                        size={18}
                        color="#666"
                        style={styles.switchIcon}
                      />
                      <View style={styles.switchRow}>
                        <Switch
                          value={values.historicalEvent}
                          onValueChange={handleSwitchChange('historicalEvent')}
                          trackColor={{false: '#E5E5E5', true: '#007AFF'}}
                          thumbColor={
                            values.historicalEvent ? '#fff' : '#f4f3f4'
                          }
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                      If Yes then Mention Any Event
                    </Text>
                    <FormField
                      placeholder="Descrive the historical event"
                      value={values.description}
                      onChangeText={handleAutoSave('description')}
                      error={touched.description && errors.description}
                    />
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                      Property Owner Description
                    </Text>
                    <FormField
                      icon="user"
                      placeholder="Write the description of the property owner"
                      value={values.ownerDescription}
                      onChangeText={handleAutoSave('ownerDescription')}
                      error={
                        touched.ownerDescription && errors.ownerDescription
                      }
                    />
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Nearby Places</Text>
                    <FormField
                      icon="tripadvisor"
                      placeholder="Nearby places for sightseeing"
                      value={values.nearbyPlaces}
                      onChangeText={handleAutoSave('nearbyPlaces')}
                      error={touched.nearbyPlaces && errors.nearbyPlaces}
                    />
                  </View>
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

// const FormField = ({icon, error, ...props}) => (
//   <>
//     <View style={styles.inputRow}>
//       {icon && (
//         <FontAwesome5Icon
//           name={icon}
//           size={16}
//           color="#666"
//           style={styles.icon}
//         />
//       )}
//       <TextInput style={styles.input} {...props} />
//     </View>
//     {error && <Text style={styles.errorText}>{error}</Text>}
//   </>
// );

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

export default PropertyUspScreen;
