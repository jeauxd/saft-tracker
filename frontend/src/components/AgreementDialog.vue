<template>
  <Dialog
    v-model:visible="dialogVisible"
    modal
    :header="agreement ? 'Edit Agreement' : 'Add New Agreement'"
    style="width: 50rem"
    @hide="resetForm"
  >
    <form @submit.prevent="handleSubmit">
      <div class="form-grid">
        <div class="form-group">
          <label for="agreementName">Agreement Name *</label>
          <InputText
            id="agreementName"
            v-model="formData.agreementName"
            required
            class="w-full"
          />
        </div>

        <div class="form-group">
          <label for="companyName">Company Name *</label>
          <InputText
            id="companyName"
            v-model="formData.companyName"
            required
            class="w-full"
          />
        </div>

        <div class="form-group">
          <label for="tokenSymbol">Token Symbol *</label>
          <InputText
            id="tokenSymbol"
            v-model="formData.tokenSymbol"
            required
            class="w-full"
          />
        </div>

        <div class="form-group">
          <label for="totalTokenAmount">Total Token Amount *</label>
          <InputText
            id="totalTokenAmount"
            v-model="formData.totalTokenAmount"
            required
            class="w-full"
          />
        </div>

        <div class="form-group">
          <label for="agreementDate">Agreement Date *</label>
          <Calendar
            id="agreementDate"
            v-model="formData.agreementDate"
            dateFormat="yy-mm-dd"
            required
            class="w-full"
          />
        </div>

        <div class="form-group full-width">
          <label for="notes">Notes</label>
          <Textarea
            id="notes"
            v-model="formData.notes"
            rows="3"
            class="w-full"
          />
        </div>
      </div>

      <div class="vesting-section">
        <div class="section-header">
          <h3>Vesting Schedule</h3>
          <Button
            type="button"
            label="Add Vesting Entry"
            icon="pi pi-plus"
            class="p-button-outlined p-button-sm"
            @click="addVestingEntry"
          />
        </div>

        <div v-for="(schedule, index) in formData.vestingSchedules" :key="index" class="vesting-entry">
          <div class="vesting-grid">
            <div class="form-group">
              <label>Expected Date *</label>
              <Calendar
                v-model="schedule.expectedDate"
                dateFormat="yy-mm-dd"
                required
                class="w-full"
              />
            </div>

            <div class="form-group">
              <label>Expected Token Amount *</label>
              <InputText
                v-model="schedule.expectedTokenAmount"
                required
                class="w-full"
              />
            </div>

            <div class="form-group">
              <label>Expected Price per Token</label>
              <InputText
                v-model="schedule.expectedPricePerToken"
                class="w-full"
              />
            </div>

            <div class="form-group">
              <label>Notes</label>
              <Textarea
                v-model="schedule.notes"
                rows="2"
                class="w-full"
              />
            </div>

            <div class="form-actions">
              <Button
                type="button"
                icon="pi pi-trash"
                class="p-button-danger p-button-text p-button-sm"
                @click="removeVestingEntry(index)"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="dialog-footer">
        <Button
          type="button"
          label="Cancel"
          class="p-button-secondary"
          @click="dialogVisible = false"
        />
        <Button
          type="submit"
          :label="agreement ? 'Update' : 'Create'"
          class="p-button-primary"
        />
      </div>
    </form>
  </Dialog>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'

interface VestingSchedule {
  expectedDate: Date | null
  expectedTokenAmount: string
  expectedPricePerToken: string
  notes: string
  isReceived: boolean
  transactionId: string
  actualAmount: string
}

interface Props {
  visible: boolean
  agreement?: any
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'save', data: any): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const dialogVisible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const formData = ref({
  agreementName: '',
  companyName: '',
  tokenSymbol: '',
  totalTokenAmount: '',
  agreementDate: null as Date | null,
  notes: '',
  vestingSchedules: [] as VestingSchedule[]
})

const resetForm = () => {
  formData.value = {
    agreementName: '',
    companyName: '',
    tokenSymbol: '',
    totalTokenAmount: '',
    agreementDate: null,
    notes: '',
    vestingSchedules: []
  }
}

const addVestingEntry = () => {
  formData.value.vestingSchedules.push({
    expectedDate: null,
    expectedTokenAmount: '',
    expectedPricePerToken: '',
    notes: '',
    isReceived: false,
    transactionId: '',
    actualAmount: ''
  })
}

const removeVestingEntry = (index: number) => {
  formData.value.vestingSchedules.splice(index, 1)
}

const handleSubmit = () => {
  const submitData = {
    ...formData.value,
    agreementDate: formData.value.agreementDate?.toISOString(),
    vestingSchedules: formData.value.vestingSchedules.map(schedule => ({
      ...schedule,
      expectedDate: schedule.expectedDate?.toISOString(),
    }))
  }
  emit('save', submitData)
}

// Watch for changes to the agreement prop
watch(() => props.agreement, (newAgreement) => {
  if (newAgreement) {
    formData.value = {
      agreementName: newAgreement.agreementName || '',
      companyName: newAgreement.companyName || '',
      tokenSymbol: newAgreement.tokenSymbol || '',
      totalTokenAmount: newAgreement.totalTokenAmount || '',
      agreementDate: newAgreement.agreementDate ? new Date(newAgreement.agreementDate) : null,
      notes: newAgreement.notes || '',
      vestingSchedules: newAgreement.vestingSchedules?.map((schedule: any) => ({
        expectedDate: schedule.expectedDate ? new Date(schedule.expectedDate) : null,
        expectedTokenAmount: schedule.expectedTokenAmount || '',
        expectedPricePerToken: schedule.expectedPricePerToken || '',
        notes: schedule.notes || '',
        isReceived: schedule.isReceived || false,
        transactionId: schedule.transactionId || '',
        actualAmount: schedule.actualAmount || ''
      })) || []
    }
  } else {
    resetForm()
  }
}, { immediate: true })
</script>

<style scoped>
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.vesting-section {
  margin-bottom: 2rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.vesting-entry {
  border: 1px solid #e5e7eb;
  border-radius: 0.5rem;
  padding: 1rem;
  margin-bottom: 1rem;
  background: #f9fafb;
}

.vesting-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 2fr auto;
  gap: 1rem;
  align-items: end;
}

.form-actions {
  display: flex;
  align-items: center;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

label {
  font-weight: 600;
  color: #374151;
}

.w-full {
  width: 100%;
}
</style>
