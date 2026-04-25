<template>
  <div class="workflow-container">
    <div class="header-container">

      <div class="d-flex align-items-center gap-2">
        <span class="managementIcon"></span>
        <h1 class="management-title">Work Flow Management</h1>
      </div>
      <!-- Toolbar -->
      <div class="input-icon-wrapper">
        <span class="search-icon">
          <span class="search-icon-svg"></span>
        </span>
        <input type="text" placeholder="Search here" v-model="searchText" />
      </div>
    </div>

    <!-- Charts Grid -->
    <div class="charts-grid">
      <!-- Daily Talk Time -->
      <div class="chart-card">
        <div class="card-content">
          <h2>Daily Talk Time</h2>
        </div>
        <div class="card-content-chart">
          <ApexChart type="area" height="200" :options="dailyOptions" :series="dailySeries" />
        </div>
      </div>

      <!-- Average Handling Time -->
      <div class="chart-card">
        <div class="card-content">
          <h2>Average Handling Time</h2>
        </div>
        <div class="card-content-chart">
          <div class="d-flex align-items-center justify-content-between gap-5 my-4">
            <div class="flex flex-column gap-2 w-100">
              <div class="d-flex justify-content-between align-items-center w-100">
                <span class="average-label">Week 1</span>
                <span class="average-value">4 Hours</span>
              </div>
              <a-progress :percent="80" :show-info="false" :stroke-color="twoColors" :stroke-width="6"
                :trail-color="twoColors" />
            </div>
            <div class="flex flex-column gap-2 w-100">
              <div class="d-flex justify-content-between align-items-center w-100">
                <span class="average-label">Week 1</span>
                <span class="average-value">4 Hours</span>
              </div>
              <a-progress :percent="60" :show-info="false" :stroke-color="twoColors" :stroke-width="6"
                :trail-color="twoColors" />
            </div>
          </div>
          <div class="d-flex align-items-center justify-content-between gap-5 mb-3">
            <div class="flex flex-column gap-2 w-100">
              <div class="d-flex justify-content-between align-items-center w-100">
                <span class="average-label">Week 1</span>
                <span class="average-value">4 Hours</span>
              </div>
              <a-progress :percent="80" :show-info="false" :stroke-color="twoColors" :stroke-width="6"
                :trail-color="twoColors" />
            </div>
            <div class="flex flex-column gap-2 w-100">
              <div class="d-flex justify-content-between align-items-center w-100">
                <span class="average-label">Week 1</span>
                <span class="average-value">4 Hours</span>
              </div>
              <a-progress :percent="60" :show-info="false" :stroke-color="twoColors" :stroke-width="6"
                :trail-color="twoColors" />
            </div>
          </div>
        </div>
      </div>

      <!-- Call Drops Over Time -->
      <div class="chart-card">
        <div class="card-content">
          <h2>Call Drops Over Time</h2>
        </div>
        <div class="card-content-chart">
          <ApexChart type="bar" height="200" :options="dropsOptions" :series="dropsSeries" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ApexChart from 'vue3-apexcharts'

const searchText = ref('')

const twoColors = {
  '0%': '#9BF9DA',
  '100%': '#18A2A5',
};

// 1) Daily Talk Time
const categories = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const dataValues = [65, 75, 60, 100, 70, 80, 85]
const dailySeries = ref([{ name: 'Talk Time', data: dataValues, color: '#19B3B5' }])
const dailyOptions = {
  chart: {
    toolbar: { show: false }
  },
  stroke: {
    curve: 'smooth',
    width: 3,
    colors: ['#19B3B5']     // green line
  },
  fill: {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      gradientToColors: ['#19B3B5'],
      opacityFrom: 0.7,
      opacityTo: 0.2
    }
  },
  dataLabels: {
    enabled: false          // hide the values above the line
  },
  xaxis: {
    categories,
    axisBorder: { show: false },
    axisTicks: { show: false },
    labels: {
      style: {
        colors: '#758EA9',
        fontSize: '12px',
        fontFamily: 'Satoshi-Medium',
        fontWeight: 500
      }
    }
  },
  yaxis: {
    min: 0,
    max: 100,
    labels: {
      offsetX: -8,
      style: {
        colors: '#758EA9',
        fontSize: '12px',
        fontFamily: 'Satoshi-Medium',
        fontWeight: 500
      }
    }
  },
  grid: {
    borderColor: '#E1EBF4',
    xaxis: { lines: { show: false } },
    yaxis: { lines: { show: false } },
    padding: { left: 0, right: 0 }
  },
  markers: {
    size: 6,
    colors: ['#19B3B5'],
    discrete: [{
      seriesIndex: 0,
      dataPointIndex: 3,
      fillColor: '#19B3B5',
      strokeWidth: 0
    }]
  },
  tooltip: { enabled: false }
}

// 2) Call Drops Over Time
const dropsSeries = ref([{ name: 'Drops', data: [5, 10, 18, 10, 5] }])
const dropsOptions = {
  chart: { toolbar: { show: false }, sparkline: { enabled: false } },
  plotOptions: { bar: { borderRadius: 0, columnWidth: '16px' } },
  xaxis: { categories: [1, 2, 3, 4, 5], tickAmount: 4, title: { text: 'Handling Time' } },
  xaxis: {
    categories: [1, 2, 3, 4, 5],
    labels: { style: { colors: '#0F345A', fontFamily: 'Satoshi-Regular', fontSize: '12px', } },
    title: {
      text: 'Handling Time',
      style: { color: '#0F345A', fontSize: '12px', fontFamily: 'Satoshi-Regular', fontWeight: 400 }
    }
  },
  yaxis: { show: false },
  dataLabels: { enabled: false },
  tooltip: { enabled: false },
  fill: {
    type: 'gradient',
    gradient: {
      shade: 'light',
      type: 'vertical',
      gradientToColors: ['rgba(155,249,218,0.5)'],
      colorStops: [
        { offset: 0, color: 'rgba(24,162,165,0.5)', opacity: 1 },
        { offset: 100, color: '#19B3B5', opacity: 1 }
      ]
    }
  },
}

</script>

<style scoped>
.workflow-container {
  height: 100%;
  width: 100%;
  background: #fff;
  box-shadow: 0px 3px 15px 0px rgba(0, 40, 85, 0.10);
  position: relative;
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  border-bottom: 1px solid #D9D9D9;
}

.managementIcon {
  display: inline-block;
  width: 30px;
  height: 30px;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'><path d='M4 12.1537V18V6V12.1537ZM14.2885 20.6152C14.6103 20.6152 14.8831 20.5034 15.1068 20.2797C15.3304 20.0561 15.4423 19.7833 15.4423 19.4615C15.4423 19.1397 15.3304 18.8669 15.1068 18.6432C14.8831 18.4196 14.6103 18.3077 14.2885 18.3077C13.9667 18.3077 13.6939 18.4196 13.4703 18.6432C13.2466 18.8669 13.1348 19.1397 13.1348 19.4615C13.1348 19.7833 13.2466 20.0561 13.4703 20.2797C13.6939 20.5034 13.9667 20.6152 14.2885 20.6152ZM20 11.5C20.3218 11.5 20.5946 11.3882 20.8183 11.1645C21.0419 10.9408 21.1538 10.6681 21.1538 10.3462C21.1538 10.0244 21.0419 9.75167 20.8183 9.528C20.5946 9.30417 20.3218 9.19225 20 9.19225C19.6782 9.19225 19.4054 9.30417 19.1818 9.528C18.9581 9.75167 18.8463 10.0244 18.8463 10.3462C18.8463 10.6681 18.9581 10.9408 19.1818 11.1645C19.4054 11.3882 19.6782 11.5 20 11.5ZM6.25 10.75H11.3848V9.25H6.25V10.75ZM6.25 14.75H11.3848V13.25H6.25V14.75ZM4.30775 19.5C3.80258 19.5 3.375 19.325 3.025 18.975C2.675 18.625 2.5 18.1974 2.5 17.6923V6.30775C2.5 5.80258 2.675 5.375 3.025 5.025C3.375 4.675 3.80258 4.5 4.30775 4.5H19.6923C20.1974 4.5 20.625 4.675 20.975 5.025C21.325 5.375 21.5 5.80258 21.5 6.30775H20C20 6.23075 19.9679 6.16025 19.9038 6.09625C19.8398 6.03208 19.7693 6 19.6923 6H4.30775C4.23075 6 4.16025 6.03208 4.09625 6.09625C4.03208 6.16025 4 6.23075 4 6.30775V17.6923C4 17.7692 4.03208 17.8398 4.09625 17.9038C4.16025 17.9679 4.23075 18 4.30775 18H9.63475V19.5H4.30775ZM14.2885 22.1152C13.5513 22.1152 12.9248 21.8573 12.4088 21.3413C11.8928 20.8253 11.6348 20.1987 11.6348 19.4615C11.6348 18.8563 11.8142 18.3211 12.173 17.8558C12.532 17.3904 12.9872 17.0802 13.5385 16.925V14.1538H19.25V12.8828C18.6987 12.7276 18.2436 12.4173 17.8848 11.952C17.5258 11.4865 17.3462 10.9512 17.3462 10.3462C17.3462 9.60908 17.6042 8.9825 18.1202 8.4665C18.6362 7.95033 19.2628 7.69225 20 7.69225C20.7372 7.69225 21.3638 7.95033 21.8798 8.4665C22.3958 8.9825 22.6538 9.60908 22.6538 10.3462C22.6538 10.9512 22.4743 11.4865 22.1152 11.952C21.7564 12.4173 21.3013 12.7276 20.75 12.8828V15.6538H15.0385V16.925C15.5898 17.0802 16.0449 17.3904 16.4038 17.8558C16.7628 18.3211 16.9423 18.8563 16.9423 19.4615C16.9423 20.1987 16.6842 20.8253 16.1683 21.3413C15.6522 21.8573 15.0257 22.1152 14.2885 22.1152Z' fill='%230F345A'/></svg>");
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
}

.management-title {
  color: #0F345A;
  font-family: 'Satoshi-Medium';
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: 19.2px;
  margin: 0;
}

.input-icon-wrapper {
  display: flex;
  align-items: center;
  position: relative;
  width: 320px;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 55%;
  transform: translateY(-50%);
}

.search-icon-svg {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='16' viewBox='0 0 15 16' fill='none'%3E%3Cpath d='M14.7583 14.0726L11.925 11.2476C12.8392 10.0829 13.3352 8.64477 13.3333 7.16423C13.3333 5.84569 12.9423 4.55675 12.2098 3.46043C11.4773 2.3641 10.4361 1.50962 9.21789 1.00503C7.99972 0.500447 6.65927 0.368425 5.36607 0.62566C4.07286 0.882895 2.88497 1.51783 1.95262 2.45018C1.02027 3.38253 0.385336 4.57042 0.128101 5.86363C-0.129134 7.15683 0.00288854 8.49728 0.507473 9.71545C1.01206 10.9336 1.86654 11.9748 2.96287 12.7074C4.0592 13.4399 5.34813 13.8309 6.66667 13.8309C8.14722 13.8327 9.58538 13.3367 10.75 12.4226L13.575 15.2559C13.6525 15.334 13.7446 15.396 13.8462 15.4383C13.9477 15.4806 14.0567 15.5024 14.1667 15.5024C14.2767 15.5024 14.3856 15.4806 14.4872 15.4383C14.5887 15.396 14.6809 15.334 14.7583 15.2559C14.8364 15.1784 14.8984 15.0863 14.9407 14.9847C14.9831 14.8832 15.0048 14.7742 15.0048 14.6642C15.0048 14.5542 14.9831 14.4453 14.9407 14.3437C14.8984 14.2422 14.8364 14.15 14.7583 14.0726ZM1.66667 7.16423C1.66667 6.17532 1.95991 5.20862 2.50932 4.38638C3.05873 3.56413 3.83962 2.92327 4.75325 2.54483C5.66688 2.16639 6.67222 2.06738 7.64212 2.2603C8.61203 2.45323 9.50294 2.92943 10.2022 3.62869C10.9015 4.32796 11.3777 5.21887 11.5706 6.18878C11.7635 7.15868 11.6645 8.16401 11.2861 9.07765C10.9076 9.99128 10.2668 10.7722 9.44452 11.3216C8.62228 11.871 7.65558 12.1642 6.66667 12.1642C5.34059 12.1642 4.06882 11.6374 3.13114 10.6998C2.19345 9.76208 1.66667 8.49031 1.66667 7.16423Z' fill='%230F345A'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center;
  display: inline-block;
  width: 15px;
  height: 16px;
}

.input-icon-wrapper input {
  width: 100%;
  height: 40px;
  padding: 10px 15px 10px 38px;
  border-radius: 40px;
  border: 1px solid #E1EBF4;
  background: #F5F7F9;
  outline: none;
  color: #758EA9;
  font-family: "Satoshi-Regular";
  font-size: 14px;
  font-weight: 400;
  line-height: 19.2px;
}



/* Charts Grid */
.charts-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 20px;
}

.chart-card {
  width: 100%;
  height: 264.075px;
  flex-shrink: 0;
  border-radius: 16.251px;
  border: 1.139px solid #EDF2F6;
  background: #FFF;
  box-shadow: 0px 4.557px 22.785px 0px rgba(131, 131, 131, 0.10);
}

.card-content {
  padding: 20px;
  padding-bottom: 0;
}

.card-content-chart {
  padding: 0 20px;
  border-top: 1.3px solid #EDF2F6;
}

.card-content h2 {
  color: #0F345A;
  font-family: 'Satoshi-Regular';
  font-size: 20px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.average-label {
  color: #77838F;
  font-family: 'Satoshi-Medium';
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

.average-value {
  color: #2E2A2A;
  text-align: right;
  font-family: 'Satoshi-Regular';
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

.apexcharts-xaxis-title {
  color: #0F345A;
  font-family: 'Satoshi-Regular';
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}

/* AHT Bars */
.bar-group {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.bar-group:last-child {
  margin-bottom: 0;
}

.bar-group .label {
  width: 60px;
  font-size: 14px;
  color: #758EA9;
}

.bar-group .value {
  margin-left: 8px;
  font-size: 14px;
  color: #0F345A;
}
</style>
