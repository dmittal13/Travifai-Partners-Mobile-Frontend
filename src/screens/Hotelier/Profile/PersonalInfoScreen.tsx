import React, {useCallback, useMemo} from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Formik} from 'formik';
import * as Yup from 'yup';
import FontAwesome5Icon from 'react-native-vector-icons/FontAwesome5';
import {useNavigation} from '@react-navigation/native';
import {setPersonalInfo} from '../../../store/dashboard/personalInfoSlice';
import {RootState} from '../../../store/dashboard/store';
import {debounce} from '../../../utils/debounce';
import {styles} from './styles';
import CustomHeader from '../../../components/Hotelier/CustomHeader';
import FloatingDropdown from '../../../components/Hotelier/FloatingDropdown';
import {DESIGNATIONS} from '../../../utils/constants';
import {setProgress} from '../../../store/dashboard/onboardingSlice';
import {calculateFormProgress} from '../../../utils/formProgress';

const validationSchema = Yup.object().shape({
  fullName: Yup.string().required('Full Name is required'),
  designation: Yup.string().required('Designation is required'),
  internalPhone: Yup.string().required('Phone number is required'),
  internalEmail: Yup.string().email('Invalid email'),
  guestPhone: Yup.string().required('Guest phone is required'),
  guestEmail: Yup.string().email('Invalid guest email'),
});

const PersonalInfoScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const personal = useSelector((state: RootState) => state.personalInfo);

  const debouncedSave = useCallback(
    debounce(values => dispatch(setPersonalInfo(values)), 500),
    [],
  );

  const designationDropdown = useMemo(
    () => DESIGNATIONS.map(item => ({label: item, value: item})),
    [],
  );

  return (
    <>
      <CustomHeader
        title="Personal Information"
        showBack
        customBackScreen="Onboarding"
      />
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Formik
            initialValues={personal}
            validationSchema={validationSchema}
            onSubmit={values => {
              dispatch(setPersonalInfo(values));
              navigation.navigate('Onboarding');
              const percentage = 100;
              dispatch(setProgress({section: 'personal', value: percentage}));
            }}>
            {({handleChange, handleSubmit, values, errors, touched}) => {
              const handleAutoSave = (field: string) => (text: string) => {
                const updated = {...values, [field]: text};
                debouncedSave(updated);
                const requiredField = [
                  'fullName',
                  'designation',
                  'internalPhone',
                  'externalPhone',
                ];
                const percentage = calculateFormProgress(
                  updated,
                  requiredField,
                );
                console.log(percentage);
                dispatch(setProgress({section: 'personal', value: percentage}));
                handleChange(field)(text);
              };

              return (
                <>
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Business Owner Name</Text>
                    <FormField
                      icon="business-time"
                      placeholder="Enter Business Owner Name"
                      value={values.fullName}
                      onChangeText={handleAutoSave('fullName')}
                      error={touched.fullName && errors.fullName}
                    />
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Designation</Text>
                    <View>
                      <FloatingDropdown
                        label="select designation"
                        icon='user-tie'
                        value={values.designation || ''}
                        onValueChange={handleAutoSave('designation')}
                        items={designationDropdown}
                        error={touched.designation && errors.designation}
                      />
                    </View>
                  </View>
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Contact Details <Text style={styles.smallTitle}>(For Internal Use)</Text> </Text>
                    <FormField
                      icon="phone-alt"
                      placeholder="Phone No"
                      value={values.internalPhone}
                      onChangeText={handleAutoSave('internalPhone')}
                      error={touched.internalPhone && errors.internalPhone}
                    />
                    <FormField
                      icon="envelope"
                      placeholder="Email Id"
                      value={values.internalEmail}
                      onChangeText={handleAutoSave('internalEmail')}
                      error={touched.internalEmail && errors.internalEmail}
                    />
                  </View>

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Contact Details <Text style={styles.smallTitle}>(For Guest Use)</Text> </Text>
                    <FormField
                      icon="phone-alt"
                      placeholder="Phone No"
                      value={values.guestPhone}
                      onChangeText={handleAutoSave('guestPhone')}
                      error={touched.guestPhone && errors.guestPhone}
                    />
                    <FormField
                      icon="envelope"
                      placeholder="Email Id"
                      value={values.guestEmail}
                      onChangeText={handleAutoSave('guestEmail')}
                      error={touched.guestEmail && errors.guestEmail}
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

export default PersonalInfoScreen;
