import { defineStore } from 'pinia'

export const useAiResponseStore = defineStore('aiResponse', {
  state: () => ({
    showAiResponse: false,
  }),
  actions: {
    toggleAiResponse() {
      this.showAiResponse = !this.showAiResponse
    },
    openAiResponse() {
      this.showAiResponse = true
    },
    closeAiResponse() {
      this.showAiResponse = false
    },
  },
})

export const useTransferToDr = defineStore('transfertodr', {
  state: () => ({
    showTransferToDr: false,
    transferData: null, 
  }),
  actions: {
    toggleTransferDr() {
      this.showTransferToDr = !this.showTransferToDr
    },
    openTransferDr() {
      this.showTransferToDr = true
    },
    closeTransferDr() {
      this.showTransferToDr = false
    },
     setTransferData(data) {
      this.transferData = data
    },
     openTransferDrWithData(data) {
      this.setTransferData(data)
      this.openTransferDr()
    }
  },
})

export const usePrescription = defineStore('prescription', {
  state: () => ({
    showPrescription: false,
  }),
  actions: {
    togglePrescription() {
      this.showPrescription = !this.showPrescription
    },
    openPrescription() {
      this.showPrescription = true
    },
    closePrescription() {
      this.showPrescription = false
    },
  },
})

export const useAddMedicalHistory = defineStore('addmedicalhistory', {
  state: () => ({
    showAddMedicalHistory: false
  }),
  actions: {
    toggleAddMedicalHistory() {
      this.showAddMedicalHistory = !this.showAddMedicalHistory
    },
    openAddMedicalHistory() {
      this.showAddMedicalHistory = true
    },
    closeAddMedicalHistory() {
      this.showAddMedicalHistory = false
    }
  }
})

export const useSelectTransferToDr = defineStore('selecttransfertodr', {
  state: () => ({
    showSelectTransferToDr: false
  }),
  actions: {
    toggleSelectTransferToDr() {
      this.showSelectTransferToDr = !this.showSelectTransferToDr
    },
    openSelectTransferToDr() {
      this.showSelectTransferToDr = true
    },
    closeSelectTransferToDr() {
      this.showSelectTransferToDr = false
    }
  }
})
