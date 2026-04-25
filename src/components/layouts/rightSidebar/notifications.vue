<template>
    <div class="notificationBox">
        <div class="iconBox">
            <img :src="icon" alt="icon image" class="img-fluid" />
        </div>
        <div class="contantBox">
            <h6>
                {{ author }}
                <span>{{ timestamp }}</span>
            </h6>
            <p>{{ message }}</p>
        </div>
    </div>
</template>

<script setup>
defineProps({
    icon: { type: String, required: true },
    author: { type: String, required: true },
    timestamp: { type: String, required: true },
    message: { type: String, required: true }
})
</script>

<style scoped>
.notificationBox {
    display: flex;
    gap: 10px;
    padding: 20px;
    border-bottom: 1px solid #E0E5EB;
}

.notificationBox .iconBox {
    width: 34px;
    height: 34px;
    flex-shrink: 0;
}

.notificationBox .contantBox {
    width: 280px;
}

.notificationBox .contantBox h6 {
    display: flex;
    justify-content: space-between;
    color: #0F345A;
    font-family: "Satoshi-Medium";
    font-size: 12px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    margin: 0;
}

.notificationBox .contantBox h6 span {
    font-family: "Satoshi-Regular";
    color: #758EA9;
    font-size: 10px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;

}

.notificationBox .contantBox p {
    width: 250px;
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
</style>
