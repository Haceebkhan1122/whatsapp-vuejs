<template>
    <div class="card">
        <h3 class="title">{{ title }}</h3>
        <apexchart type="bar" height="250" :options="chartOptions" :series="series" />
    </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
    title: String,
    categories: Array,
    series: Array,
    colors: Array,
    showLabels: { type: Boolean, default: true },
})

const chartOptions = ref({
    chart: {
        type: 'bar',
        toolbar: { show: false }
    },
    plotOptions: {
        bar: {
            horizontal: false,
            columnWidth: '40%',
            borderRadius: 4,
        }
    },
    dataLabels: { enabled: false },
    xaxis: {
        categories: props.categories,
        tickAmount: props.categories.length,
        axisBorder: { show: false },
        axisTicks: { show: false },
        labels: {
            show: props.showLabels,
            rotate: 0,
            rotateAlways: false,
            hideOverlappingLabels: false,
            showDuplicates: true,
            trim: false,
            offsetX: 0,
            offsetY: 0,
            style: {
                fontSize: '7.326px',
                colors: '#2E2A2A',
                fontFamily: 'Satoshi-Regular',
                fontWeight: 400,
                fontStyle: 'normal',
                lineHeight: 'normal',
            },
            formatter: (val) => {
                const words = val.split(/\s+/)
                if (words.length <= 2) return words
                const lines = []
                for (let i = 0; i < words.length; i += 2) {
                    lines.push(words.slice(i, i + 2).join(' '))
                }
                return lines
            }
        }
    },
    colors: props.colors || ['#00BCD4', '#0A3D62'],
    legend: {
        position: 'bottom',
        fontSize: '12px'
    },
    yaxis: {
        labels: {
            formatter: val => Number(val).toFixed(2)
        }
    },
    grid: {
        borderColor: '#e0e0e0'
    }
})
</script>

<style scoped>
.card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
    flex: 1;
    min-width: 300px;
}

.title {
    font-size: 16px;
    font-weight: 600;
    padding: 16px;
}
</style>
