<template>
  <div class="dashboard">
    <div class="header-section">
      <h1>SAFT Agreement Dashboard</h1>
      <Button
        label="Add New Agreement"
        icon="pi pi-plus"
        @click="showAddDialog = true"
        class="p-button-success"
      />
    </div>

    <div class="stats-section">
      <Card class="stat-card">
        <template #title>Total Agreements</template>
        <template #content>
          <div class="stat-value">{{ agreements.length }}</div>
        </template>
      </Card>

      <Card class="stat-card">
        <template #title>Tokens Received</template>
        <template #content>
          <div class="stat-value">{{ formatNumber(totalReceived) }}</div>
        </template>
      </Card>

      <Card class="stat-card">
        <template #title>Pending Tokens</template>
        <template #content>
          <div class="stat-value">{{ formatNumber(totalPending) }}</div>
        </template>
      </Card>
    </div>

    <div class="agreements-section">
      <DataTable
        :value="agreements"
        expandableRows
        v-model:expandedRows="expandedRows"
        dataKey="id"
        class="p-datatable-sm"
      >
        <Column expander style="width: 3rem" />
        <Column field="agreementName" header="Agreement Name" sortable />
        <Column field="companyName" header="Company" sortable />
        <Column field="tokenSymbol" header="Token" sortable />
        <Column field="totalTokenAmount" header="Total Tokens" sortable>
          <template #body="{ data }">
            {{ formatNumber(data.totalTokenAmount) }}
          </template>
        </Column>
        <Column field="agreementDate" header="Date" sortable>
          <template #body="{ data }">
            {{ formatDate(data.agreementDate) }}
          </template>
        </Column>
        <Column header="Actions">
          <template #body="{ data }">
            <Button
              icon="pi pi-pencil"
              class="p-button-text p-button-sm"
              @click="editAgreement(data)"
            />
            <Button
              icon="pi pi-trash"
              class="p-button-text p-button-danger p-button-sm"
              @click="confirmDelete(data)"
            />
          </template>
        </Column>

        <template #expansion="{ data }">
          <VestingScheduleTable :schedules="data.vestingSchedules" @update="updateVesting" />
        </template>
      </DataTable>
    </div>

    <!-- Add Agreement Dialog -->
    <AgreementDialog
      v-model:visible="showAddDialog"
      @save="handleSaveAgreement"
    />

    <!-- Edit Agreement Dialog -->
    <AgreementDialog
      v-model:visible="showEditDialog"
      :agreement="selectedAgreement"
      @save="handleUpdateAgreement"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAgreementsStore } from '@/stores/agreements'
import { useToast } from 'primevue/usetoast'
import AgreementDialog from '@/components/AgreementDialog.vue'
import VestingScheduleTable from '@/components/VestingScheduleTable.vue'
import dayjs from 'dayjs'

const agreementsStore = useAgreementsStore()
const toast = useToast()

const showAddDialog = ref(false)
const showEditDialog = ref(false)
const selectedAgreement = ref(null)
const expandedRows = ref({})

const agreements = computed(() => agreementsStore.agreements)

const totalReceived = computed(() => {
  return agreements.value.reduce((total, agreement) => {
    const received = agreement.vestingSchedules
      .filter(schedule => schedule.isReceived)
      .reduce((sum, schedule) => sum + parseFloat(schedule.actualAmount || schedule.expectedTokenAmount), 0)
    return total + received
  }, 0)
})

const totalPending = computed(() => {
  return agreements.value.reduce((total, agreement) => {
    const pending = agreement.vestingSchedules
      .filter(schedule => !schedule.isReceived)
      .reduce((sum, schedule) => sum + parseFloat(schedule.expectedTokenAmount), 0)
    return total + pending
  }, 0)
})

const formatNumber = (value: string | number) => {
  return parseFloat(value.toString()).toLocaleString()
}

const formatDate = (date: string) => {
  return dayjs(date).format('MMM DD, YYYY')
}

const editAgreement = (agreement: any) => {
  selectedAgreement.value = { ...agreement }
  showEditDialog.value = true
}

const confirmDelete = async (agreement: any) => {
  if (confirm(`Are you sure you want to delete "${agreement.agreementName}"?`)) {
    const result = await agreementsStore.deleteAgreement(agreement.id)
    if (result.success) {
      toast.add({ severity: 'success', summary: 'Success', detail: 'Agreement deleted successfully' })
    } else {
      toast.add({ severity: 'error', summary: 'Error', detail: result.error })
    }
  }
}

const handleSaveAgreement = async (agreementData: any) => {
  const result = await agreementsStore.createAgreement(agreementData)
  if (result.success) {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Agreement created successfully' })
    showAddDialog.value = false
  } else {
    toast.add({ severity: 'error', summary: 'Error', detail: result.error })
  }
}

const handleUpdateAgreement = async (agreementData: any) => {
  const result = await agreementsStore.updateAgreement(selectedAgreement.value.id, agreementData)
  if (result.success) {
    toast.add({ severity: 'success', summary: 'Success', detail: 'Agreement updated successfully' })
    showEditDialog.value = false
    selectedAgreement.value = null
  } else {
    toast.add({ severity: 'error', summary: 'Error', detail: result.error })
  }
}

const updateVesting = () => {
  // Refresh data after vesting schedule update
  agreementsStore.fetchAgreements()
}

onMounted(() => {
  agreementsStore.fetchAgreements()
})
</script>

<style scoped>
.dashboard {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.header-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  text-align: center;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: var(--primary-color);
}

.agreements-section {
  margin-top: 2rem;
}
</style>
