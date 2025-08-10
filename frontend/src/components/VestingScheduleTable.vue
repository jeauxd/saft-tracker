<template>
  <div class="vesting-table">
    <h4>Vesting Schedule</h4>
    <DataTable :value="schedules" class="p-datatable-sm">
      <Column field="expectedDate" header="Expected Date" sortable>
        <template #body="{ data }">
          {{ formatDate(data.expectedDate) }}
        </template>
      </Column>
      <Column field="expectedTokenAmount" header="Expected Amount" sortable>
        <template #body="{ data }">
          {{ formatNumber(data.expectedTokenAmount) }}
        </template>
      </Column>
      <Column field="expectedPricePerToken" header="Expected Price" sortable>
        <template #body="{ data }">
          {{ data.expectedPricePerToken ? `$${formatNumber(data.expectedPricePerToken)}` : '-' }}
        </template>
      </Column>
      <Column field="notes" header="Notes">
        <template #body="{ data }">
          {{ data.notes || '-' }}
        </template>
      </Column>
      <Column field="isReceived" header="Status">
        <template #body="{ data }">
          <span :class="['status-badge', data.isReceived ? 'received' : 'pending']">
            {{ data.isReceived ? 'Received' : 'Pending' }}
          </span>
        </template>
      </Column>
      <Column field="transactionId" header="Transaction ID">
        <template #body="{ data }">
          {{ data.transactionId || '-' }}
        </template>
      </Column>
      <Column header="Actions">
        <template #body="{ data }">
          <Button
            :label="data.isReceived ? 'Edit Receipt' : 'Mark Received'"
            :icon="data.isReceived ? 'pi pi-pencil' : 'pi pi-check'"
            class="p-button-sm p-button-text"
            @click="editReceipt(data)"
          />
        </template>
      </Column>
    </DataTable>

    <!-- Receipt Dialog -->
    <Dialog
      v-model:visible="showReceiptDialog"
      modal
      header="Mark as Received"
      style="width: 25rem"
    >
      <div class="receipt-form">
        <div class="form-group">
          <label for="transactionId">Transaction ID *</label>
          <InputText
            id="transactionId"
            v-model="receiptForm.transactionId"
            required
            class="w-full"
          />
        </div>

        <div class="form-group">
          <label for="actualAmount">Actual Amount Received</label>
          <InputText
            id="actualAmount"
            v-model="receiptForm.actualAmount"
            class="w-full"
            placeholder="Leave blank to use expected amount"
          />
        </div>

        <div class="form-group">
          <Checkbox
            id="isReceived"
            v-model="receiptForm.isReceived"
            binary
          />
          <label for="isReceived" class="ml-2">Mark as received</label>
        </div>
      </div>

      <template #footer>
        <Button
          label="Cancel"
          class="p-button-text"
          @click="showReceiptDialog = false"
        />
        <Button
          label="Save"
          @click="saveReceipt"
        />
      </template>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from 'primevue/usetoast'
import axios from 'axios'
import dayjs from 'dayjs'

interface Props {
  schedules: any[]
}

interface Emits {
  (e: 'update'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const toast = useToast()
const showReceiptDialog = ref(false)
const selectedSchedule = ref<any>(null)
const receiptForm = ref({
  transactionId: '',
  actualAmount: '',
  isReceived: false
})

const formatDate = (date: string) => {
  return dayjs(date).format('MMM DD, YYYY')
}

const formatNumber = (value: string) => {
  return parseFloat(value).toLocaleString()
}

const editReceipt = (schedule: any) => {
  selectedSchedule.value = schedule
  receiptForm.value = {
    transactionId: schedule.transactionId || '',
    actualAmount: schedule.actualAmount || '',
    isReceived: schedule.isReceived || false
  }
  showReceiptDialog.value = true
}

const saveReceipt = async () => {
  try {
    await axios.patch(`${import.meta.env.VITE_API_BASE_URL}/vesting/${selectedSchedule.value.id}`, receiptForm.value)

    toast.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Receipt updated successfully'
    })

    showReceiptDialog.value = false
    emit('update')
  } catch (error: any) {
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: error.response?.data?.message || 'Failed to update receipt'
    })
  }
}
</script>

<style scoped>
.vesting-table {
  padding: 1rem;
  background: white;
  border-radius: 0.5rem;
  border: 1px solid #e5e7eb;
}

.status-badge {
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge.received {
  background: #d1fae5;
  color: #065f46;
}

.status-badge.pending {
  background: #fef3c7;
  color: #92400e;
}

.receipt-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group:last-child {
  flex-direction: row;
  align-items: center;
}

.w-full {
  width: 100%;
}

.ml-2 {
  margin-left: 0.5rem;
}
</style>
