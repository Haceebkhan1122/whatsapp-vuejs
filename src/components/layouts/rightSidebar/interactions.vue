<template>
    <div class="spacing01">
        <div class="placeholder1">
            <div class="search-bar">
                <input type="text" placeholder="Search interactions" class="input" aria-label="Search profile" />
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path
                        d="M8 18V12H10V14H18V16H10V18H8ZM0 16V14H6V16H0ZM4 12V10H0V8H4V6H6V12H4ZM8 10V8H18V10H8ZM12 6V0H14V2H18V4H14V6H12ZM0 4V2H10V4H0Z"
                        fill="#19B3B5" />
                </svg>
            </div>
        </div>
        <div class="his01">
            <h5>Sep 2024</h5>
            <ul class="listHistory">

                <li v-for="(item, index) in items" :key="index" class="mb-2">
                    <div class="listCollapse" @click="toggle(index)"
                        :class="{ 'active': selected === index, '': selected !== index }">
                        <div class="d-flex gap-2">
                            <div class="icon">
                                <img :src="icon" alt="icon image" class="img-fluid" />
                            </div>
                            <div class="detail">
                                <h4>{{ item.title }}</h4>
                                <p>{{ item.date }}</p>
                            </div>
                            <div class="detailicon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28"
                                    fill="none">
                                    <path
                                        d="M17.5627 13.9999L10.9667 20.5959L9.7373 19.3666L15.104 13.9999L9.7373 8.63324L10.9667 7.40386L17.5627 13.9999Z"
                                        fill="#0F345A" />
                                </svg>
                            </div>
                        </div>
                        <div v-if="selected === index" class="collapse-box">
                            <div class="boxCont">
                                <div class="box01">
                                    <p>Channel: <span>Call </span></p>
                                </div>
                                <div class="box01">
                                    <p>Caller: <span>03094283453 </span></p>
                                </div>
                                <div class="box01">
                                    <p>Flow: <span>Both </span></p>
                                </div>
    
    
                                <div class="box01">
                                    <p>Extension: <span>03094283453 </span></p>
                                </div>
    
                                <div class="box01">
                                    <p>Duration: <span>0 hrs 0 mins 2 secs </span></p>
                                </div>
    
                                <div class="box01">
                                    <p>Queue: <span>Urdu_Agent_ </span></p>
                                </div>
    
                                <div class="box01">
                                    <p>Agent(s): <span class="view">View </span></p>
                                </div>
    
                                <div class="box01">
                                    <p>Directions: <span class="dir">INBOUND </span></p>
                                </div>
                                <div class="box01">
                                    <p>Work Codes: <span class="view">View </span></p>
                                </div>
    
                                <div class="box01">
                                    <p>Comment : <span>No comment </span></p>
                                </div>
    
                                <div class="box01">
                                    <p>Surveys: <span>No Surveys </span></p>
                                    <button class="savesurvey">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16"
                                            fill="none">
                                            <path
                                                d="M12.0013 13.9999L14.668 11.3333L13.7346 10.3999L12.668 11.4666V8.68325H11.3346V11.4666L10.268 10.3999L9.33464 11.3333L12.0013 13.9999ZM9.33464 15.9999V14.6666H14.668V15.9999H9.33464ZM4.0013 13.3333C3.63464 13.3333 3.32075 13.2027 3.05964 12.9416C2.79852 12.6805 2.66797 12.3666 2.66797 11.9999V2.66659C2.66797 2.29992 2.79852 1.98603 3.05964 1.72492C3.32075 1.46381 3.63464 1.33325 4.0013 1.33325H8.66797L12.668 5.33325V7.34992H11.3346V5.99992H8.0013V2.66659H4.0013V11.9999H8.0013V13.3333H4.0013Z"
                                                fill="#19B3B5" />
                                        </svg> Saved Surveys
                                    </button>
                                </div>
                                <div class="box01">
                                    <p>Audio : <span class="permission"> Recording permission not allowed </span></p>
                                </div>
                            </div>
    
                        </div>
                    </div>
                </li>
            </ul>
        </div>
    </div>
</template>
<script setup>
import icon from '@/assets/images/icon.svg'
import { ref } from 'vue'

const selected = ref(null)

const items = [
    {
        title: 'Inbound whatsapp interaction  from DoctorNow Queue',
        date: "Sep 11, 2024, 8:15 PM",
        content: 'Content for section 1'
    },
    {
        title: 'Inbound whatsapp interaction  from DoctorNow Queue',
        date: "Sep 11, 2024, 8:15 PM",
        content: 'Content for section 2'
    },
    {
        title: 'Inbound whatsapp interaction  from DoctorNow Queue',
        date: "Sep 11, 2024, 8:15 PM",
        content: 'Content for section 3'
    },
]

function toggle(index) {
    selected.value = selected.value === index ? null : index
}
</script>
<style scoped>
.listCollapse.active .detailicon svg {
    transform: rotate(90deg);
}

.boxCont {
    display: flex;
    flex-wrap: wrap;
    padding: 0px 12px;
}

.boxCont .box01 {
    width: 50%;
}

.boxCont .box01 p {
    color: #0F345A;
    font-family: "Satoshi-Medium";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.boxCont .box01 p span {
    display: block;
    font-family: "Satoshi-Regular";
}

.view {
    color: #19B3B5;
    font-family: "Satoshi-Medium";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    text-decoration-line: underline;
    text-decoration-style: solid;
    text-decoration-skip-ink: auto;
    text-decoration-thickness: auto;
    text-underline-offset: auto;
    text-underline-position: from-font;
}

.savesurvey {
    color: #19B3B5;
    font-family: "Satoshi-Medium";
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    letter-spacing: -0.12px;
    display: flex;
    height: 24px;
    padding: 6px 8px 6px 6px;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 15px;
    border: 1px solid #1DADAE;
    background: #FFF;
}

.permission {
    color: #DA4949;

}

.spacing01 {
    padding: 0 20px;
}

.collapse-box {
    border-top: 1px solid #EBEEF3;
    padding-top: 14px;
    margin-top: 14px;
}

.his01 {
    height: 500px;
    overflow-y: auto;
}

.his01::-webkit-scrollbar {
    display: none;
}

.his01 h5 {
    color: #0F345A;
    font-family: "Satoshi-Regular";
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    margin-bottom: 14px;
}

.his01 .listHistory {
    padding: 0;
    margin: 0;
}

.his01 .listHistory li .icon {
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    position: relative;
    top: 4px;
}

.his01 .listHistory li .detail {
    width: 200px;
}

.his01 .listHistory li .detail h4 {
    color: #0F345A;
    font-family: "Satoshi-Medium";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.his01 .listHistory li .detail p {
    color: #758EA9;
    font-family: "Satoshi-Regular";
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    margin: 0;
}
</style>