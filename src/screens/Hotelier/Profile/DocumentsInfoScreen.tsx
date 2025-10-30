// import React, {useCallback} from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Alert,
//   ToastAndroid,
// } from 'react-native';
// import {useDispatch, useSelector} from 'react-redux';
// import {Formik} from 'formik';
// import * as Yup from 'yup';
// import {useNavigation} from '@react-navigation/native';
// import {
//   setDocumentField,
//   clearDocumentField,
// } from '../../../store/dashboard/documentsSlice';
// import {RootState} from '../../../store/dashboard/store';
// import {styles} from './styles';
// import CustomHeader from '../../../components/Hotelier/CustomHeader';
// import FileUploadField from '../../../components/Hotelier/FileUploadField';
// import FloatingDropdown from '../../../components/Hotelier/FloatingDropdown';
// import {debounce} from '../../../utils/debounce';
// import {setProgress} from '../../../store/dashboard/onboardingSlice';
// import {uploadPropertyDocument} from '../../../api/hotelOnboardingApi';

// const ID_PROOF_OPTIONS = [
//   'Passport',
//   'Aadhar Card',
//   'Driver’s License',
//   'National ID',
// ];

// const validationSchema = Yup.object().shape({
//   partnershipDeed: Yup.mixed().required('Partnership Deed is required'),
//   idProofType: Yup.string().required('ID Proof Type is required'),
//   idProofFile: Yup.mixed().required('ID Proof File is required'),
//   bankStatement: Yup.mixed().required('Bank Statement is required'),
//   panCard: Yup.mixed().required('PAN Card is required'),
//   cancelledCheque: Yup.mixed().required('Cancelled Cheque is required'),
// });

// const DocumentsScreen = () => {
//   const dispatch = useDispatch();
//   const navigation = useNavigation();
//   const documents = useSelector((state: RootState) => state.documents);

//   const debouncedSave = useCallback(
//     debounce((field: string, value: any) => {
//       dispatch(setDocumentField({field: field as any, value}));
//     }, 400),
//     [],
//   );

//   return (
//     <>
//       <CustomHeader
//         title="Upload Documents"
//         showBack
//         customBackScreen="Onboarding"
//       />
//       <View style={styles.container}>
//         <ScrollView contentContainerStyle={styles.scrollContainer}>
//           <Formik
//             initialValues={documents}
//             enableReinitialize
//             validationSchema={validationSchema}
//             onSubmit={async (values, {validateForm}) => {
//               console.log("Values : " , values);
//               try {
//                 const uploads: {field: string; file: any; category: string}[] = [
//                   {
//                     field: 'partnershipDeed',
//                     file: values.partnershipDeed,
//                     category: 'Ownership/Lease',
//                   },
//                   {
//                     field: 'bankStatement',
//                     file: values.bankStatement,
//                     category: 'Financial Docs',
//                   },
//                   {
//                     field: 'panCard',
//                     file: values.panCard,
//                     category: 'Financial Docs',
//                   },
//                   {
//                     field: 'cancelledCheque',
//                     file: values.cancelledCheque,
//                     category: 'Financial Docs',
//                   },
//                   {
//                     field: 'idProofFile',
//                     file: values.idProofFile,
//                     category: 'ID Proof',
//                   },
//                   {
//                     field: 'gstCert',
//                     file: values.gstCert,
//                     category: 'Legal Docs',
//                   },
//                   {
//                     field: 'propertyDeed',
//                     file: values.propertyDeed,
//                     category: 'Ownership/Lease',
//                   },
//                   {
//                     field: 'leaseAgreement',
//                     file: values.leaseAgreement,
//                     category: 'Ownership/Lease',
//                   },
//                   {field: 'noc', file: values.noc, category: 'Ownership/Lease'},
//                   {
//                     field: 'fireSafety',
//                     file: values.fireSafety,
//                     category: 'Compliance',
//                   },
//                   {
//                     field: 'healthCert',
//                     file: values.healthCert,
//                     category: 'Compliance',
//                   },
//                   {
//                     field: 'tourismLicense',
//                     file: values.tourismLicense,
//                     category: 'Compliance',
//                   },
//                   {
//                     field: 'fssaiLicense',
//                     file: values.fssaiLicense,
//                     category: 'Compliance',
//                   },
//                 ];

//                 for (const item of uploads) {
//                   if (item.file) {
//                     console.log("Files uploading")
//                     await uploadPropertyDocument(item.category, {
//                       uri: item.file.uri,
//                       name: item.file.name,
//                       type: item.file.type || 'application/pdf',
//                     });
//                   }
//                 }

//                 dispatch(setProgress({section: 'documents', value: 100}));
//                 Alert.alert('Success', 'All documents uploaded successfully.');
//                 navigation.navigate('Onboarding');
//               } catch (error: any) {
//                 Alert.alert(
//                   'Upload Failed',
//                   error?.message || 'Some documents could not be uploaded.',
//                 );
//               }
//             }}>
//             {({handleSubmit, setFieldValue, errors, touched, values}) => {
//               const handleFileChange =
//                 (field: string) => (file: {uri: string; name: string}) => {
//                   setFieldValue(field, file);
//                   debouncedSave(field, file);
//                   ToastAndroid.show(
//                     'File uploaded successfully!',
//                     ToastAndroid.SHORT,
//                   );
//                 };

//               const handleRemove = (field: string) => () => {
//                 setFieldValue(field, null);
//                 dispatch(clearDocumentField(field as any));
//                 ToastAndroid.show('File removed.', ToastAndroid.SHORT);
//               };

//               const renderFileField = (
//                 label: string,
//                 field: keyof typeof documents,
//                 required = false,
//               ) => (
//                 <FileUploadField
//                   key={field}
//                   label={label}
//                   value={values[field]}
//                   onChange={handleFileChange(field)}
//                   onRemove={handleRemove(field)}
//                   error={touched[field] && errors[field]}
//                 />
//               );

//               return (
//                 <>
//                   <Text style={styles.sectionTitle}>Legal Registration Documents</Text>
//                   {renderFileField('GST Registration Certificate', 'gstCert')}
//                   {renderFileField(
//                     'Partnership Deed / MOA',
//                     'partnershipDeed',
//                     true,
//                   )}

//                   <Text style={styles.sectionTitle}>Property Ownership or Lease Documents</Text>
//                   {renderFileField('Property Deed', 'propertyDeed')}
//                   {renderFileField('Lease Agreement', 'leaseAgreement')}
//                   {renderFileField('No Objection Certificate (NOC)', 'noc')}

//                   <View style={styles.section}>
//                     <Text style={styles.sectionTitle}>Identification Proof</Text>
//                     <View>
//                       <FloatingDropdown
//                         label="select id proof type"
//                         icon=''
//                         value={values.idProofType || ''}
//                         onValueChange={val => {
//                         setFieldValue('idProofType', val);
//                         debouncedSave('idProofType', val);
//                       }}
//                       items={ID_PROOF_OPTIONS.map(i => ({label: i, value: i}))}
//                       error={touched.idProofType && errors.idProofType}
//                       />
//                     </View>
//                   </View>
//                   {renderFileField('ID Proof File', 'idProofFile', true)}

//                   <Text style={styles.sectionTitle}>Financial Documents</Text>

//                   {renderFileField('Bank Statement', 'bankStatement', true)}
//                   {renderFileField('PAN Card', 'panCard', true)}
//                   {renderFileField('Cancelled Cheque', 'cancelledCheque', true)}



//                   {/* Optional fields */}
//                   <Text style={styles.sectionTitle}>Compliance and Safety Certificates</Text>
//                   {renderFileField('Fire Safety Certificate', 'fireSafety')}
//                   {renderFileField('Health and Hygiene Certificate', 'healthCert')}
//                   {renderFileField('Tourism License', 'tourismLicense')}
//                   <Text style={styles.sectionTitle}>Special Licenses</Text>
//                   {renderFileField('FSSAI License (Food Safety License)', 'fssaiLicense')}

//                   <View style={styles.submitSection}>
//                     <TouchableOpacity
//                       style={styles.submitBtn}
//                       onPress={handleSubmit}>
//                       <Text style={styles.submitText}>Submit</Text>
//                     </TouchableOpacity>
//                   </View>
//                 </>
//               );
//             }}
//           </Formik>
//         </ScrollView>
//       </View>
//     </>
//   );
// };

// export default DocumentsScreen;



import React, {useCallback} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  ToastAndroid,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Formik} from 'formik';
import * as Yup from 'yup';
import {useNavigation} from '@react-navigation/native';
import {
  setDocumentField,
  clearDocumentField,
} from '../../../store/dashboard/documentsSlice';
import {RootState} from '../../../store/dashboard/store';
import {styles} from './styles';
import CustomHeader from '../../../components/Hotelier/CustomHeader';
import FileUploadField from '../../../components/Hotelier/FileUploadField';
import FloatingDropdown from '../../../components/Hotelier/FloatingDropdown';
import {debounce} from '../../../utils/debounce';
import {setProgress} from '../../../store/dashboard/onboardingSlice';
import {uploadPropertyDocument} from '../../../api/hotelOnboardingApi';

const ID_PROOF_OPTIONS = [
  'Passport',
  'Aadhar Card',
  'Driver’s License',
  'National ID',
];

const validationSchema = Yup.object().shape({
  partnershipDeed: Yup.mixed().required('Partnership Deed is required'),
  idProofType: Yup.string().required('ID Proof Type is required'),
  idProofFile: Yup.mixed().required('ID Proof File is required'),
  bankStatement: Yup.mixed().required('Bank Statement is required'),
  panCard: Yup.mixed().required('PAN Card is required'),
  cancelledCheque: Yup.mixed().required('Cancelled Cheque is required'),
});

const DocumentsScreen = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const rawDocuments = useSelector((state: RootState) => state.documents);

  // Ensure all fields exist with defaults
  const documents = {
    partnershipDeed: rawDocuments.partnershipDeed ?? null,
    idProofType: rawDocuments.idProofType ?? '',
    idProofFile: rawDocuments.idProofFile ?? null,
    bankStatement: rawDocuments.bankStatement ?? null,
    panCard: rawDocuments.panCard ?? null,
    cancelledCheque: rawDocuments.cancelledCheque ?? null,
    gstCert: rawDocuments.gstCert ?? null,
    propertyDeed: rawDocuments.propertyDeed ?? null,
    leaseAgreement: rawDocuments.leaseAgreement ?? null,
    noc: rawDocuments.noc ?? null,
    fireSafety: rawDocuments.fireSafety ?? null,
    healthCert: rawDocuments.healthCert ?? null,
    tourismLicense: rawDocuments.tourismLicense ?? null,
    fssaiLicense: rawDocuments.fssaiLicense ?? null,
  };

  const debouncedSave = useCallback(
    debounce((field: string, value: any) => {
      dispatch(setDocumentField({field: field as any, value}));
    }, 400),
    [],
  );

  return (
    <>
      <CustomHeader
        title="Upload Documents"
        showBack
        customBackScreen="Onboarding"
      />
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Formik
            initialValues={documents}
            enableReinitialize
            validationSchema={validationSchema}
            validateOnMount={true}
            onSubmit={async (values, {validateForm}) => {
              console.log('Formik onSubmit triggered', values);
              try {
                const uploads: {field: string; file: any; category: string}[] = [
                  {field: 'partnershipDeed', file: values.partnershipDeed, category: 'Ownership/Lease'},
                  {field: 'bankStatement', file: values.bankStatement, category: 'Financial Docs'},
                  {field: 'panCard', file: values.panCard, category: 'Financial Docs'},
                  {field: 'cancelledCheque', file: values.cancelledCheque, category: 'Financial Docs'},
                  {field: 'idProofFile', file: values.idProofFile, category: 'ID Proof'},
                  {field: 'gstCert', file: values.gstCert, category: 'Legal Docs'},
                  {field: 'propertyDeed', file: values.propertyDeed, category: 'Ownership/Lease'},
                  {field: 'leaseAgreement', file: values.leaseAgreement, category: 'Ownership/Lease'},
                  {field: 'noc', file: values.noc, category: 'Ownership/Lease'},
                  {field: 'fireSafety', file: values.fireSafety, category: 'Compliance'},
                  {field: 'healthCert', file: values.healthCert, category: 'Compliance'},
                  {field: 'tourismLicense', file: values.tourismLicense, category: 'Compliance'},
                  {field: 'fssaiLicense', file: values.fssaiLicense, category: 'Compliance'},
                ];

                for (const item of uploads) {
                  if (item.file?.uri && item.file?.name) {
                    console.log(`Uploading ${item.field}...`);
                    await uploadPropertyDocument(item.category, {
                      uri: item.file.uri,
                      name: item.file.name,
                      type: item.file.type || 'application/pdf',
                    });
                  }
                }

                dispatch(setProgress({section: 'documents', value: 100}));
                Alert.alert('Success', 'All documents uploaded successfully.');
                navigation.navigate('Onboarding');
              } catch (error: any) {
                Alert.alert(
                  'Upload Failed',
                  error?.message || 'Some documents could not be uploaded.',
                );
              }
            }}>
            {({handleSubmit, setFieldValue, setFieldTouched, validateForm, errors, touched, values}) => {
              const handleFileChange = (field: string) => (file: {uri: string; name: string}) => {
                setFieldValue(field, file);
                debouncedSave(field, file);
                ToastAndroid.show('File uploaded successfully!', ToastAndroid.SHORT);
              };

              const handleRemove = (field: string) => () => {
                setFieldValue(field, null);
                dispatch(clearDocumentField(field as any));
                ToastAndroid.show('File removed.', ToastAndroid.SHORT);
              };

              const renderFileField = (
                label: string,
                field: keyof typeof documents,
                required = false,
              ) => (
                <FileUploadField
                  key={field}
                  label={label}
                  value={values[field]}
                  onChange={handleFileChange(field)}
                  onRemove={handleRemove(field)}
                  error={touched[field] && errors[field]}
                />
              );

              return (
                <>
                  <Text style={styles.sectionTitle}>Legal Registration Documents</Text>
                  {renderFileField('GST Registration Certificate', 'gstCert')}
                  {renderFileField('Partnership Deed / MOA', 'partnershipDeed', true)}

                  <Text style={styles.sectionTitle}>Property Ownership or Lease Documents</Text>
                  {renderFileField('Property Deed', 'propertyDeed')}
                  {renderFileField('Lease Agreement', 'leaseAgreement')}
                  {renderFileField('No Objection Certificate (NOC)', 'noc')}

                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Identification Proof</Text>
                    <FloatingDropdown
                      label="Select ID Proof Type"
                      icon=""
                      value={values.idProofType}
                      onValueChange={val => {
                        setFieldValue('idProofType', val);
                        debouncedSave('idProofType', val);
                      }}
                      items={ID_PROOF_OPTIONS.map(i => ({label: i, value: i}))}
                      error={touched.idProofType && errors.idProofType}
                    />
                  </View>

                  {renderFileField('ID Proof File', 'idProofFile', true)}

                  <Text style={styles.sectionTitle}>Financial Documents</Text>
                  {renderFileField('Bank Statement', 'bankStatement', true)}
                  {renderFileField('PAN Card', 'panCard', true)}
                  {renderFileField('Cancelled Cheque', 'cancelledCheque', true)}

                  <Text style={styles.sectionTitle}>Compliance and Safety Certificates</Text>
                  {renderFileField('Fire Safety Certificate', 'fireSafety')}
                  {renderFileField('Health and Hygiene Certificate', 'healthCert')}
                  {renderFileField('Tourism License', 'tourismLicense')}

                  <Text style={styles.sectionTitle}>Special Licenses</Text>
                  {renderFileField('FSSAI License (Food Safety License)', 'fssaiLicense')}

                  <View style={styles.submitSection}>
                    <TouchableOpacity
                      style={styles.submitBtn}
                      onPress={async () => {
                        console.log('Submit pressed');
                        const errors = await validateForm();
                        if (Object.keys(errors).length > 0) {
                          Object.keys(errors).forEach((key) =>
                            setFieldTouched(key as keyof typeof values, true)
                          );
                          ToastAndroid.show(
                            'Please fill all required fields.',
                            ToastAndroid.SHORT,
                          );
                          return;
                        }
                        handleSubmit();
                      }}>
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

export default DocumentsScreen;
