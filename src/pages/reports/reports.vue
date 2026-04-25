<template>
    <div class="row report-wrapper scrollable">
        <div class="col-lg-3">
            <div class="d-flex align-items-center gap-12">
                <span class="iconReport"></span>
                <h3 class="reportTitleleft"> Reports </h3>
            </div>
            <div class="search-bar">
                <input v-model="searchProfile" type="text" placeholder="Search profile" class="input"
                    aria-label="Search profile" />
            </div>
            <div class="wrapeLabelSelect">
                <label for="">Select Report</label>
                <select class="form-select" aria-label="Default select example">
                    <option selected>Call Center Report</option>
                    <option value="1">One</option>
                    <option value="2">Two</option>
                    <option value="3">Three</option>
                </select>
            </div>
            <div class="accordion" id="accordionExample">
                <div class="accordion-item">
                    <h2 class="accordion-header" id="headingOne">
                        <button class="accordion-button" type="button" data-bs-toggle="collapse"
                            data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                            <span class="filtericon"></span>
                            <h5 class="accordTitle">Filters </h5>
                        </button>
                    </h2>
                    <div id="collapseOne" class="accordion-collapse collapse show" aria-labelledby="headingOne"
                        data-bs-parent="#accordionExample">
                        <div class="accordion-body">
                            <div class="wrapeLabelSelect">
                                <label for="">Date Range</label>
                                <select class="form-select arrowSelect" aria-label="Default select example">
                                    <option selected>Select Date</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                </select>
                            </div>
                            <div class="wrapeLabelSelect">
                                <label for="">Channel Name</label>
                                <select class="form-select arrowSelect" aria-label="Default select example">
                                    <option selected>Select Name</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                </select>
                            </div>
                            <div class="wrapeLabelSelect">
                                <label for="">Queue Name </label>
                                <select class="form-select arrowSelect" aria-label="Default select example">
                                    <option selected>Select Queue</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                </select>
                            </div>
                            <div class="wrapeLabelSelect">
                                <label for="">Source Number</label>
                                <select class="form-select" aria-label="Default select example">
                                    <option selected>Enter Number</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                </select>
                            </div>
                            <div class="wrapeLabelSelect">
                                <label for="">Destination Number</label>
                                <select class="form-select" aria-label="Default select example">
                                    <option selected>Enter Number</option>
                                    <option value="1">One</option>
                                    <option value="2">Two</option>
                                    <option value="3">Three</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <button class="genBtn"> Generate Report </button>
        </div>
        <div class="col-lg-9">
            <div class="wrape_right">
                <div class="col-lg-12">
                    <div class="row chart-container">
                        <div class="col-lg-4">
                            <BarChart title="Hemoglobin"
                                :categories="['Waiting', 'IVR-Hangup', 'Answered (No Transfer)', 'Answered (Transfer)', 'Abandoned']"
                                :series="[
                                    { name: 'Inbound', data: [1, 1, 5, 2, 3] },
                                    { name: 'Outbound', data: [0.5, 0.5, 0, 1, 3] }
                                ]" />
                        </div>
                        <div class="col-lg-4">
                            <BarChart title="Interaction Duration Graph (In Minutes)"
                                :categories="['Max Wait Time', 'Max Ring Time', 'Max Wrap Up Time', 'Max Inbound Duration', 'Max Hound Duration']"
                                :series="[
                                    { name: 'Query Data', data: [2, 4, 7, 6, 5] }
                                ]" :colors="['#00BCD4']" />
                        </div>
                        <div class="col-lg-4">
                            <BarChart title="Interaction Group by Day Graph" :categories="[' ']" :show-labels="false"
                                :series="[
                                    { name: 'Total Calls', data: [8] },
                                    { name: 'Answered', data: [5] },
                                    { name: 'Abandoned', data: [1] },
                                    { name: 'IVR Hangup', data: [6] },
                                    { name: 'Transferred', data: [2] },
                                    { name: 'Outbound', data: [2] }
                                ]" :colors="[
                                    '#19B3B5',
                                    '#F7A35B',
                                    '#0F345A',
                                    '#01AFF4',
                                    '#059A76',
                                    '#9DA3A7'
                                ]" />
                        </div>
                    </div>
                </div>

                <div class="wrape_table">
                    <table class="tableCustom table">
                        <thead>
                            <th>Date</th>
                            <th>DID/DOD</th>
                            <th>CLI/DST</th>
                            <th>Caller Name</th>
                            <th> Status </th>
                            <th> Direction </th>
                            <th> Campaign </th>
                            <th> Campaign </th>
                        </thead>
                        <tbody>
                            <td>12/05/2025 </td>
                            <td> 922111111111 </td>
                            <td> 9233359996832 </td>
                            <td> Shan Haider </td>
                            <td> Closed </td>
                            <td> Inbound </td>
                            <td> Inbound </td>
                            <td>
                                <div class="d-flex"> <img :src="WhatsappSvg" class="whatsappIco" />
                                    MeriSehat_WA_flow_New </div>
                            </td>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import WhatsappSvg from '../../assets/svg/whatsapp.svg';
import BarChart from '../reports/reportRightBar.vue';

const searchProfile = ref('')
</script>

<style scoped>

.report-wrapper {
    display: flex;
    flex-direction: row;
    width: 100%;
    padding: 20px;
    height: 100vh;
    overflow-y: auto;
}
.chart-container {
    margin-bottom: 20px;
}


.accordion-button {
    background-color: #fff !important;
}


.accordion-button:focus {
    border: none;
    outline: none;
    box-shadow: none;
}

.accordion-button:active {
    border: none;
    outline: none;
    box-shadow: none;
}


.iconReport {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M7.25 16.75H13.75V15.25H7.25V16.75ZM7.25 12.75H16.75V11.25H7.25V12.75ZM7.25 8.75H16.75V7.25H7.25V8.75ZM5.30775 20.5C4.80258 20.5 4.375 20.325 4.025 19.975C3.675 19.625 3.5 19.1974 3.5 18.6923V5.30775C3.5 4.80258 3.675 4.375 4.025 4.025C4.375 3.675 4.80258 3.5 5.30775 3.5H18.6923C19.1974 3.5 19.625 3.675 19.975 4.025C20.325 4.375 20.5 4.80258 20.5 5.30775V18.6923C20.5 19.1974 20.325 19.625 19.975 19.975C19.625 20.325 19.1974 20.5 18.6923 20.5H5.30775ZM5.30775 19H18.6923C18.7692 19 18.8398 18.9679 18.9038 18.9038C18.9679 18.8398 19 18.7692 19 18.6923V5.30775C19 5.23075 18.9679 5.16025 18.9038 5.09625C18.8398 5.03208 18.7692 5 18.6923 5H5.30775C5.23075 5 5.16025 5.03208 5.09625 5.09625C5.03208 5.16025 5 5.23075 5 5.30775V18.6923C5 18.7692 5.03208 18.8398 5.09625 18.9038C5.16025 18.9679 5.23075 19 5.30775 19Z' fill='%230F345A'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    display: block;
    width: 24px;
    height: 24px;
}

.charts {
    display: flex;
    align-items: center;
    width: 200px;
    height: 200px;

}

.wrape_right {
    width: 100%;
    display: flex;
    flex-direction: column;
    background-color: #fff;
}


.whatsappIco {
    display: block;
    width: 24px;
    height: 24px;
    margin-right: 6px;
}

.wrape_table {
    width: 100%;
}

.wrape_table th {
    height: 52px;
    flex-shrink: 0;
    background: #F5F7F9;
    vertical-align: middle;
    padding-left: 20px;
}


.wrape_table td {
    height: 52px;
    flex-shrink: 0;
    background: #FFF;
    border-bottom: 1px solid #D9D9D9;
    vertical-align: middle;
    padding-left: 20px;
}

.reportTitleleft {
    color: #0F345A;
    font-family: 'Satoshi-bold';
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 19.2px;
    /* 120% */
    margin: 0;
    margin-left: 6px !important;
}

.wrapeLabelSelect {
    margin-bottom: 10px;
}

.wrapeLabelSelect label {
    margin-bottom: 10px;
}

.search-bar {
    margin-top: 10px;
    margin-bottom: 10px;
}

.genBtn {
    width: 70%;
    display: flex;
    height: 40px;
    padding: 21.333px 66.667px;
    justify-content: center;
    align-items: center;
    gap: 10.667px;
    flex-shrink: 0;
    aspect-ratio: 45/8;
    color: #FFF;
    text-align: center;
    font-family: 'Satoshi-Bold';
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 120%;
    /* 19.2px */
    text-transform: uppercase;
    border-radius: 110.497px;
    background: linear-gradient(270deg, rgba(24, 162, 165, 0.50) 0%, rgba(155, 249, 218, 0.50) 100%), #19B3B5;
    border: none;
    outline: none;
    margin: auto;
    margin-top: 22px !important;
    white-space: nowrap;
}

.input {
    width: 100%;
    display: flex;
    height: 40px;
    padding: 10px 15px;
    align-items: center;
    gap: 16px;
    flex-shrink: 0;
    border-radius: 40px;
    border: 1px solid #E1EBF4;
    background: #F5F7F9;
    color: #758EA9;
    font-family: "Satoshi-Regular";
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 19.2px;
    /* 137.143% */
    padding-left: 45px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='15' height='16' viewBox='0 0 15 16' fill='none'%3E%3Cpath d='M14.7583 14.0726L11.925 11.2476C12.8392 10.0829 13.3352 8.64477 13.3333 7.16423C13.3333 5.84569 12.9423 4.55675 12.2098 3.46043C11.4773 2.3641 10.4361 1.50962 9.21789 1.00503C7.99972 0.500447 6.65927 0.368425 5.36607 0.62566C4.07286 0.882895 2.88497 1.51783 1.95262 2.45018C1.02027 3.38253 0.385336 4.57042 0.128101 5.86363C-0.129134 7.15683 0.00288854 8.49728 0.507473 9.71545C1.01206 10.9336 1.86654 11.9748 2.96287 12.7074C4.0592 13.4399 5.34813 13.8309 6.66667 13.8309C8.14722 13.8327 9.58538 13.3367 10.75 12.4226L13.575 15.2559C13.6525 15.334 13.7446 15.396 13.8462 15.4383C13.9477 15.4806 14.0567 15.5024 14.1667 15.5024C14.2767 15.5024 14.3856 15.4806 14.4872 15.4383C14.5887 15.396 14.6809 15.334 14.7583 15.2559C14.8364 15.1784 14.8984 15.0863 14.9407 14.9847C14.9831 14.8832 15.0048 14.7742 15.0048 14.6642C15.0048 14.5542 14.9831 14.4453 14.9407 14.3437C14.8984 14.2422 14.8364 14.15 14.7583 14.0726ZM1.66667 7.16423C1.66667 6.17532 1.95991 5.20862 2.50932 4.38638C3.05873 3.56413 3.83962 2.92327 4.75325 2.54483C5.66688 2.16639 6.67222 2.06738 7.64212 2.2603C8.61203 2.45323 9.50294 2.92943 10.2022 3.62869C10.9015 4.32796 11.3777 5.21887 11.5706 6.18878C11.7635 7.15868 11.6645 8.16401 11.2861 9.07765C10.9076 9.99128 10.2668 10.7722 9.44452 11.3216C8.62228 11.871 7.65558 12.1642 6.66667 12.1642C5.34059 12.1642 4.06882 11.6374 3.13114 10.6998C2.19345 9.76208 1.66667 8.49031 1.66667 7.16423Z' fill='%230F345A'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: center left 15px;
}

.input:focus {
    border-color: #2563eb;
    outline: none;
}

.empty-text-click {
    color: #97A9BD;
    text-align: center;
    font-family: "Satoshi-Medium";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
    /* 137.143% */
}

.placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-top: 3rem;
    gap: 1.25rem;
}

.empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-top: 146px;
    gap: 0;
}

.empty-icon {
    opacity: 0.5;
}

.empty-text {
    color: #0F345A;
    text-align: center;
    font-family: "Satoshi-Medium";
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 19.2px;
    /* 120% */
    margin-bottom: 0.5rem;
    margin-top: 20px;
}

.filtericon {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='25' viewBox='0 0 24 25' fill='none'%3E%3Cpath d='M10.2787 18V16.5H13.7115V18H10.2787ZM6.404 13.25V11.75H17.5865V13.25H6.404ZM3.5 8.5V7H20.5V8.5H3.5Z' fill='%230F345A'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;
    display: block;
    width: 24px;
    height: 24px;
}

.accordTitle {
    color: #0F345A;
    font-family: 'Satoshi-Medium';
    font-size: 12.698px;
    font-style: normal;
    font-weight: 500;
    line-height: 130%;
    /* 16.508px */
    margin: 0px;
    margin-left: 6px !important;
}

.form-select {
    width: 100%;
    color: #97A9BD;
    font-family: 'Satoshi-Regular';
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 107.5%;
    /* 17.2px */
    height: 45px;
    flex-shrink: 0;
    border-radius: 12px;
    border: 0.841px solid rgba(142, 150, 160, 0.30) !important;
    outline: none;

    background: #FFF;

    box-shadow: 0px 3.365px 16.825px 0px rgba(131, 131, 131, 0.10);

}

label {
    color: #0F345A;
    font-family: 'Satoshi-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.form-select option {
    color: #97A9BD;
    font-family: 'Satoshi-Regular';
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 107.5%;
    /* 15.05px */
    border: none;
    outline: none;
}


.form-select:focus {
    outline: none;
    border: none;
    box-shadow: none;
}

.form-select:active {
    outline: none;
    border: none;
    box-shadow: none;
}
</style>