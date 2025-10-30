import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {Field, Formik} from 'formik';
import * as Yup from 'yup';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import DateTimePicker from '@react-native-community/datetimepicker';
import {saveRules} from '../../../store/dashboard/rulesSlice';
import {RootState} from '../../../store/dashboard/store';
import {debounce} from '../../../utils/debounce';
import {styles} from './styles';
import CustomHeader from '../../../components/Hotelier/CustomHeader';
import {setProgress} from '../../../store/dashboard/onboardingSlice';
import { submitPropertyRules } from '../../../api/hotelOnboardingApi';


const validationSchema = Yup.object().shape({
  coupleRules: Yup.string().required(),
  guestRules: Yup.string().required(),
  checkInTime: Yup.string().required(),
  checkOutTime: Yup.string().required(),
  petPolicy: Yup.string().required(),
  otherRules: Yup.string().required(),
});

const RulesRegulationsScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const rules = useSelector((state: RootState) => state.rules);

  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);

  const debouncedSave = useCallback(
    debounce(values => dispatch(saveRules(values)), 500),
    [],
  );
  return (
    <>
      <CustomHeader
        title="Rules and Regulations"
        showBack
        showLogout
        customBackScreen="Onboarding"
      />

      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Formik
            initialValues={rules}
            validationSchema={validationSchema}
            onSubmit={async values => {
              dispatch(saveRules(values));
              const percentage = 100;
              dispatch(
                setProgress({
                  section: 'rules',
                  value: percentage,
                }),
              );
              try {
                await submitPropertyRules({
                  coupleRule : values.coupleRules,
                  guestRule : values.guestRules,
                  otherRule : values.otherRules,
                  petRule : values.petPolicy,
                  checkInTime : values.checkInTime,
                  checkOutTime : values.checkOutTime,
                });
                navigation.navigate('Onboarding');
              } catch (err) {
                console.log(`API Error ${err}`);
              }
            }}>
            {({handleChange, handleSubmit, values, errors, touched, setFieldValue}) => {
              const handleAutoSave = (field: string) => (text: string) => {
                const updated = {...values, [field]: text};
                debouncedSave(updated);
                handleChange(field)(text);
              };

              const handleTimeChange = (field : string, date : Date | undefined) => {
                if(date) {
                  const formatted = date.toLocaleTimeString([], {
                    hour : '2-digit',
                    minute : '2-digit',
                  });
                  setFieldValue(field, formatted);
                  debouncedSave({...values, [field]:formatted});
                }
              };

              return (
                <>
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Checkin Time</Text>
                    <TouchableOpacity onPress={() => setShowCheckInPicker(true)}>
                      <FormField
                        icon="user-clock"
                        placeholder="Select Check-in time"
                        value={values.checkInTime}
                        editable={false}
                        onChangeText={handleAutoSave('checkInTime')}
                        error={touched.checkInTime && errors.checkInTime}
                      />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>CheckOut Time</Text>
                    <TouchableOpacity onPress={() => setShowCheckOutPicker(true)}>
                      <FormField
                        icon="user-clock"
                        placeholder="checkout time"
                        value={values.checkOutTime}
                        editable={false}
                        onChangeText={handleAutoSave('checkOutTime')}
                        error={touched.checkOutTime && errors.checkOutTime}
                      />
                    </TouchableOpacity>
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Couple Rule</Text>
                    <FormField
                      icon="user-friends"
                      placeholder="Couple Rules"
                      value={values.coupleRules}
                      onChangeText={handleAutoSave('coupleRules')}
                      error={touched.coupleRules && errors.coupleRules}
                    />
                  </View>
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Guest Rule</Text>
                    <FormField
                      icon="users"
                      placeholder="Guest Rules"
                      value={values.guestRules}
                      onChangeText={handleAutoSave('guestRules')}
                      error={touched.guestRules && errors.guestRules}
                    />
                  </View>
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Pet Policy</Text>
                    <FormField
                      icon="paw"
                      placeholder="Pet Policy"
                      value={values.petPolicy}
                      onChangeText={handleAutoSave('petPolicy')}
                      error={touched.petPolicy && errors.petPolicy}
                    />
                  </View>
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Other Rules</Text>
                    <FormField
                      icon="clipboard"
                      placeholder="Other Rules"
                      value={values.otherRules}
                      onChangeText={handleAutoSave('otherRules')}
                      error={touched.otherRules && errors.otherRules}
                    />
                  </View>
                  <View style={styles.submitSection}>
                    <TouchableOpacity
                      style={styles.submitBtn}
                      onPress={handleSubmit}>
                      <Text style={styles.submitText}>Submit</Text>
                    </TouchableOpacity>
                  </View>

                  {showCheckInPicker && (
                    <DateTimePicker
                      mode='time'
                      value={new Date()}
                      is24Hour={false}
                      display='default'
                      onChange={(e, date) => {
                        setShowCheckInPicker(false);
                        handleTimeChange('checkInTime' , date);
                      }}
                    />
                  )}

                  {showCheckOutPicker && (
                    <DateTimePicker
                      mode="time"
                      value={new Date()}
                      is24Hour={false}
                      display="default"
                      onChange={(e, date) => {
                        setShowCheckOutPicker(false);
                        handleTimeChange('checkOutTime', date);
                      }}
                    />
                  )}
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
    <View style={[styles.inputContainer ,style]}>
      {icon && (
        <FontAwesome5Icon
          name={icon}
          size={16}
          color="#666"
          style={styles.inputIcon}
        />
      )}
      <TextInput
        style={[styles.input, icon ? styles.inputWithIcon : styles.inputWithoutIcon]}
        placeholderTextColor="#999"
        {...props}
      />
    </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
  </View>
);

export default RulesRegulationsScreen;
