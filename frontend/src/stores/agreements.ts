import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

interface VestingSchedule {
  id?: string
  expectedDate: string
  expectedTokenAmount: string
  expectedPricePerToken?: string
  notes?: string
  isReceived: boolean
  transactionId?: string
  actualAmount?: string
}

interface SaftAgreement {
  id?: string
  agreementName: string
  companyName: string
  tokenSymbol: string
  totalTokenAmount: string
  agreementDate: string
  notes?: string
  vestingSchedules: VestingSchedule[]
}

export const useAgreementsStore = defineStore('agreements', () => {
  const agreements = ref<SaftAgreement[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchAgreements = async () => {
    loading.value = true
    error.value = null

    try {
      const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/agreements`)
      agreements.value = response.data
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to fetch agreements'
    } finally {
      loading.value = false
    }
  }

  const createAgreement = async (agreementData: SaftAgreement) => {
    loading.value = true
    error.value = null

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/agreements`, agreementData)
      agreements.value.unshift(response.data)
      return { success: true, data: response.data }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to create agreement'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  const updateAgreement = async (id: string, agreementData: Partial<SaftAgreement>) => {
    loading.value = true
    error.value = null

    try {
      const response = await axios.patch(`${import.meta.env.VITE_API_BASE_URL}/agreements/${id}`, agreementData)
      const index = agreements.value.findIndex(a => a.id === id)
      if (index !== -1) {
        agreements.value[index] = response.data
      }
      return { success: true, data: response.data }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to update agreement'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  const deleteAgreement = async (id: string) => {
    loading.value = true
    error.value = null

    try {
      await axios.delete(`${import.meta.env.VITE_API_BASE_URL}/agreements/${id}`)
      agreements.value = agreements.value.filter(a => a.id !== id)
      return { success: true }
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Failed to delete agreement'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  return {
    agreements,
    loading,
    error,
    fetchAgreements,
    createAgreement,
    updateAgreement,
    deleteAgreement
  }
})
