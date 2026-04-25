<template>
    <div class="chatsBox" :class="{ 'chatsBox--selected': selected }" @click="$emit('select')">
        <div class="iconBox">
            <img :src="image" alt="icon image" class="img-fluid-icon" />
        </div>
        <div class="contantBox">
            <h6>
                {{ author }}
                <span>{{ timestamp }}</span>
            </h6>
            <div class="d-flex justify-content-between align-items-center">
                <p>{{ message }}</p><span class="badge">1</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
const searchText = ref('')
defineProps({
    author: { type: String, required: true },
    timestamp: { type: String, required: true },
    message: { type: String, required: true },
    image: { type: String, required: false },
    selected: { type: Boolean, default: false }
})
</script>

<style scoped>
.chatsBox {
    display: flex;
    gap: 10px;
    padding: 19px;
    border-bottom: 1px solid #E0E5EB;
    cursor: pointer;
    transition: background 0.2s;
}

.chatsBox--selected {
    background: #F5F7F9;
}

.chatsBox .iconBox {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
}

.img-fluid-icon {
    max-width: 100%;
    height: auto;
    border-radius: 50%;
}

.chatsBox .contantBox {
    width: 280px;
}

.chatsBox .contantBox h6 {
    display: flex;
    justify-content: space-between;
    color: #0F345A;
    font-family: "Satoshi-Medium";
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    margin-bottom: 5px;
}

.chatsBox .contantBox h6 span {
    overflow: hidden;
    color: #0F345A;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: 'Satoshi-Regular';
    font-size: 13.598px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;

}

.chatsBox .contantBox p {
    width: 220px;
    margin: 0;
    overflow: hidden;
    color: #0F345A;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: "Satoshi-Regular";
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
}

.badge {
    display: inline-flex;
    padding: 0px 8px;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10px;
    border-radius: 20px;
    background: #19B3B5;
    color: #FFF;
    font-family: 'Satoshi-Bold';
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 19.2px;
    margin-left: 7.14px;
}
</style>
