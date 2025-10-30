import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ToastAndroid,
} from 'react-native';
import {pick} from '@react-native-documents/picker';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

interface FileObject {
  uri: string;
  name: string;
}

interface FileUploadFieldProps {
  label: string;
  value: FileObject | '';
  onChange: (file: FileObject) => void;
  onRemove?: () => void;
  error?: string | boolean;
}

const FileUploadField: React.FC<FileUploadFieldProps> = ({
  label,
  value,
  onChange,
  onRemove,
  error,
}) => {
  const handlePick = async () => {
    try {
      const res = await pick({allowMultiSelection: false});
      if (res.length > 0) {
        const fileObj = {
          uri: res[0].uri,
          name: res[0].name,
        };
        onChange(fileObj);
        ToastAndroid.show('File uploaded successfully!', ToastAndroid.SHORT);
      }
    } catch (e) {
      ToastAndroid.show('Failed to upload file', ToastAndroid.SHORT);
    }
  };

  return (
    <View style={styles.fieldContainer}>
      {/* <Text style={styles.label}>{label}</Text> */}

      {!value ? (
        <TouchableOpacity onPress={handlePick} style={styles.uploadButton}>
          <Text style={styles.buttonText}>{label}</Text>
          <FontAwesome name="upload" size={14} color="#000" />
        </TouchableOpacity>
      ) : (
        <View style={styles.fileRow}>
          <Text style={styles.fileName}>{value.name}</Text>
          <TouchableOpacity onPress={onRemove}>
            <FontAwesome name="times-circle" size={18} color="#d32f2f" />
          </TouchableOpacity>
        </View>
      )}

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

export default FileUploadField;

const styles = StyleSheet.create({
  fieldContainer: {marginBottom: 10, marginHorizontal : 40},
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent : 'space-between',
    // backgroundColor: 'white',
    borderBottomWidth : 1,
    borderColor : '#000',
    paddingVertical: 10,
    paddingHorizontal: 8,
    paddingRight : 20,
    borderRadius: 20,
  },
  buttonText: {
    color: '#000',
    marginLeft: 8,
    fontWeight: '500',
    fontSize: 11,
  },
  fileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f1f1f1',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  fileName: {
    fontSize: 13,
    color: '#333',
    fontStyle: 'italic',
    flex: 1,
  },
  error: {
    color: '#d32f2f',
    fontSize: 12,
    marginTop: 4,
  },
});
