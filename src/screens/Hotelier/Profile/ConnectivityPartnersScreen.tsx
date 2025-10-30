import React, {useCallback, useMemo} from 'react';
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
import {saveConnectivity} from '../../../store/dashboard/connectivitySlice';
import {RootState} from '../../../store/dashboard/store';
import {debounce} from '../../../utils/debounce';
import {styles} from './styles';
import CustomHeader from '../../../components/Hotelier/CustomHeader';
import FloatingDropdown from '../../../components/Hotelier/FloatingDropdown';
import {CONNECTIVITY_PARTNERS} from '../../../utils/constants';
import {Switch} from 'react-native-gesture-handler';
import {submitConnectivityInfo} from '../../../api/hotelOnboardingApi';
import {setProgress} from '../../../store/dashboard/onboardingSlice';
import {calculateFormProgress} from '../../../utils/formProgress';

const validationSchema = Yup.object().shape({
  workCM: Yup.boolean(),
  channelManager: Yup.string().required(),
  workTA: Yup.boolean(),
  travelAgency: Yup.string().required(),
  travelAgencyContact : Yup.string().required(),
});

const ConnectivityPartnersInfoScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const connectivity = useSelector((state: RootState) => state.connectivity);

  const debouncedSave = useCallback(
    debounce(values => dispatch(saveConnectivity(values)), 500),
    [],
  );

  const connectivityPartnersDropdown = useMemo(
    () =>
      CONNECTIVITY_PARTNERS.map(item => ({
        label: item,
        value: item,
      })),
    [],
  );
  return (
    <>
      <CustomHeader
        title="Connectivity Partners"
        showBack
        customBackScreen="Onboarding"
      />
      <View style={styles.container}>
        {/* <Text style={styles.header}>Connectivity Partners</Text> */}
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Formik
            initialValues={connectivity}
            validationSchema={validationSchema}
            onSubmit={async values => {
              dispatch(saveConnectivity(values));
              const percentage = 100;
              dispatch(
                setProgress({
                  section: 'connectivity',
                  value: percentage,
                }),
              );
              try {
                await submitConnectivityInfo({
                  channelManagerUsed: values.workCM,
                  connectedWithTravelAgency: values.workTA,
                  channelManagerName: values.channelManager,
                  travelAgencyName: values.travelAgency,
                  travelAgencyContact : values.travelAgencyContact,
                });
                navigation.navigate('Onboarding');
              } catch (error) {
                console.error('API Error', error);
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
                const requiredField = [
                  'workCM',
                  'workTA',
                  'channelManager',
                  'travelAgency',
                  'travelAgencyContact'
                ];
                const percentage = calculateFormProgress(
                  updated,
                  requiredField,
                );
                console.log(percentage);
                dispatch(
                  setProgress({
                    section: 'connectivity',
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
                    <Text style={styles.sectionTitle}>
                      Do you work with any Channel Manager
                    </Text>
                    <View style={styles.switchContainer}>
                      <FontAwesome5Icon
                        name="server"
                        size={24}
                        color="#666"
                        style={styles.switchIcon}
                      />
                      <View style={styles.switchRow}>
                        <Switch
                          value={values.workCM}
                          onValueChange={handleSwitchChange('workCM')}
                          trackColor={{false: '#E5E5E5', true: '#007AFF'}}
                          thumbColor={values.workCM ? '#fff' : '#f4f3f4'}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                      Select Name of Channel Manager (If Yes)
                    </Text>
                    <View>
                      <FloatingDropdown
                        label="name of channel manager"
                        icon="server"
                        value={values.channelManager || ''}
                        onValueChange={handleAutoSave('channelManager')}
                        items={connectivityPartnersDropdown}
                        error={touched.channelManager && errors.channelManager}
                        searchable
                      />
                    </View>
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                      Are you connected with a Travel Agency
                    </Text>
                    <View style={styles.switchContainer}>
                      <FontAwesome5Icon
                        name="globe"
                        size={24}
                        color="#666"
                        style={styles.switchIcon}
                      />
                      <View style={styles.switchRow}>
                        <Switch
                          value={values.workTA}
                          onValueChange={handleSwitchChange('workTA')}
                          trackColor={{false: '#E5E5E5', true: '#007AFF'}}
                          thumbColor={values.workTA ? '#fff' : '#f4f3f4'}
                        />
                      </View>
                    </View>
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                      If Yes then Name the Agencies
                    </Text>
                    <FormField
                      placeholder="Name of the Agencies"
                      value={values.travelAgency}
                      onChangeText={handleAutoSave('travelAgency')}
                      error={touched.travelAgency && errors.travelAgency}
                    />
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                      Contacts of Travel Agencies
                    </Text>
                    <FormField
                      placeholder="Name of the Agencies"
                      value={values.travelAgencyContact}
                      onChangeText={handleAutoSave('travelAgencyContact')}
                      error={touched.travelAgencyContact && errors.travelAgencyContact}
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

export default ConnectivityPartnersInfoScreen;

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
