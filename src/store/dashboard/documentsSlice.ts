import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface FileObject {
  uri: string;
  name: string;
}

export interface DocumentState {
  gstCert?: FileObject | '';
  partnershipDeed?: FileObject | '';
  propertyDeed?: FileObject | '';
  leaseAgreement?: FileObject | '';
  noc?: FileObject | '';
  idProofType?: string;
  idProofFile?: FileObject | '';
  bankStatement?: FileObject | '';
  panCard?: FileObject | '';
  cancelledCheque?: FileObject | '';
  fireSafety?: FileObject | '';
  healthCert?: FileObject | '';
  tourismLicense?: FileObject | '';
  fssaiLicense?: FileObject | '';
}

const initialState: DocumentState = {};

const documentSlice = createSlice({
  name: 'documents',
  initialState,
  reducers: {
    setDocumentField: (
      state,
      action: PayloadAction<{
        field: keyof DocumentState;
        value: any;
      }>,
    ) => {
      const {field, value} = action.payload;
      state[field] = value;
    },
    clearDocumentField: (state, action: PayloadAction<keyof DocumentState>) => {
      state[action.payload] = '';
    },
    resetDocuments: () => initialState,
  },
});

export const {setDocumentField, clearDocumentField, resetDocuments} =
  documentSlice.actions;
export default documentSlice.reducer;
