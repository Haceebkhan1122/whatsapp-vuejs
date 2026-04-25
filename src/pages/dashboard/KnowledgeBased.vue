<template>
    <div class="kb-container">
        <!-- Header -->
        <header class="kb-header">
            <div class="d-flex align-items-center gap-2">
                <span class="knowledge-icon"></span>
                <h1 class="kb-title">Knowledge Base</h1>
            </div>
            <div class="input-icon-wrapper">
                <span class="search-icon">
                    <span class="search-icon-svg"></span>
                </span>
                <input type="text" placeholder="Search here" v-model="searchQuery" />
            </div>
        </header>

        <div class="kb-body">
            <!-- Article Grid -->
            <section class="kb-grid">
                <article v-for="article in filteredArticles" :key="article.id">
                    <img :src="article.image" alt="" class="kb-card__img" />
                    <div class="kb-card__info">
                        <span class="kb-card__category">{{ article.category }}</span>
                        <h2 class="kb-card__title">{{ article.title }}</h2>
                        <div class="kb-card__meta">
                            <div class="d-flex align-items-center gap-2">
                                <span class="profile-icon"></span>
                                <span class="kb-card__author">{{ article.author }}</span>
                            </div>
                            <div class="d-flex align-items-center gap-2">
                                <span class="calender-icon"></span>
                                <span class="kb-card__date">{{ article.date }}</span>

                            </div>
                        </div>
                    </div>
                </article>
            </section>

            <!-- Sidebar -->
            <aside class="kb-sidebar">
                <div class="kb-widget">
                    <h3 class="kb-widget__title">Most Liked Articles</h3>
                    <ul class="kb-list">
                        <li v-for="item in likedArticles1" :key="item.id" class="kb-list__item">
                            <img :src="item.image" alt="" class="kb-list__img" />
                            <div class="kb-list__text">
                                <p class="kb-list__meta">{{ item.category }}</p>
                                <p class="kb-list__title">{{ item.title }}</p>
                                <p class="kb-list__meta text-capitalize">{{ item.date }}</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div class="kb-widget">
                    <h3 class="kb-widget__title">Most Liked Articles</h3>
                    <ul class="kb-list">
                        <li v-for="item in likedArticles2" :key="item.id" class="kb-list__item">
                            <img :src="item.image" alt="" class="kb-list__img" />
                            <div class="kb-list__text">
                                <p class="kb-list__meta">{{ item.category }}</p>
                                <p class="kb-list__title">{{ item.title }}</p>
                                <p class="kb-list__meta text-capitalize">{{ item.date }}</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </aside>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const searchQuery = ref('')

const articles = ref([
    {
        id: 1,
        category: 'HEALTH',
        title: 'How to reset your Password',
        author: 'Saif Abbas',
        date: 'Apr 10, 2025',
        image: 'https://blog.collabwriting.com/content/images/2024/03/Untitled-design--1-.jpg'
    },
    {
        id: 2,
        category: 'MEDICAL',
        title: 'Feature Update: New Dashboard',
        author: 'Salman Siddiqui',
        date: 'Apr 10, 2025',
        image: 'https://media.istockphoto.com/id/1443245439/photo/business-meeting-businesswoman-woman-office-portrait-job-career-happy-businessman-teamwork.jpg?s=612x612&w=0&k=20&c=1ZR02c1UKfGdBCNWzzKlrwrVZuEiOqnAKcKF4V_t038='
    },
    {
        id: 3,
        category: 'HEALTH',
        title: 'Getting Started by Fatima Noor',
        author: 'Fatima Noor',
        date: 'Apr 10, 2025',
        image: 'https://blog.collabwriting.com/content/images/2024/03/Untitled-design--1-.jpg'
    },
    {
        id: 4,
        category: 'HEALTH',
        title: 'Troubleshooting Login Issues',
        author: 'Junaid Ashraf',
        date: 'Apr 10, 2025',
        image: 'https://blog.collabwriting.com/content/images/2024/03/Untitled-design--1-.jpg'
    },
    {
        id: 5,
        category: 'HEALTH',
        title: 'Feature Update: New Dashboard',
        author: 'Zain Siddiqui',
        date: 'Apr 10, 2025',
        image: 'https://blog.collabwriting.com/content/images/2024/03/Untitled-design--1-.jpg'
    },
    {
        id: 6,
        category: 'HEALTH',
        title: 'Getting Started by Sana Ahmed',
        author: 'Sana Ahmed',
        date: 'Apr 10, 2025',
        image: 'https://blog.collabwriting.com/content/images/2024/03/Untitled-design--1-.jpg'
    }
])

const likedArticles1 = ref([
    {
        id: 'l1',
        category: 'HEALTH',
        title: 'Feature Update: New Dashboard',
        date: 'Saif Abbas',
        image: 'https://blog.collabwriting.com/content/images/2024/03/Untitled-design--1-.jpg'
        /* you can swap date/author positions here to match exactly */
    },
    {
        id: 'l2',
        category: 'HEALTH',
        title: 'Can AI detect diabetes?',
        date: 'Saif Abbas',
        image: 'https://blog.collabwriting.com/content/images/2024/03/Untitled-design--1-.jpg'
    },
    {
        id: 'l3',
        category: 'HEALTH',
        title: 'Can AI detect diabetes?',
        date: 'Saif Abbas',
        image: 'https://blog.collabwriting.com/content/images/2024/03/Untitled-design--1-.jpg'
    }
])

const likedArticles2 = ref([
    {
        id: 'l4',
        category: 'HEALTH',
        title: 'Getting Started',
        date: 'Sep 5, 2023',
        image: 'https://blog.collabwriting.com/content/images/2024/03/Untitled-design--1-.jpg'
    },
    {
        id: 'l5',
        category: 'HEALTH',
        title: 'Troubleshooting Login Issues',
        date: 'Sep 5, 2023',
        image: 'https://blog.collabwriting.com/content/images/2024/03/Untitled-design--1-.jpg'
    }
])

const filteredArticles = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()
    if (!q) return articles.value
    return articles.value.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    )
})
</script>

<style scoped>
.kb-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f5f6fa;
    padding: 20px;
}

.knowledge-icon {
    display: inline-block;
    width: 24px;
    height: 24px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none'%3E%3Cpath d='M4 12.1537V18V6V12.1537ZM14.2885 20.6152C14.6103 20.6152 14.8831 20.5034 15.1068 20.2797C15.3304 20.0561 15.4423 19.7833 15.4423 19.4615C15.4423 19.1397 15.3304 18.8669 15.1068 18.6432C14.8831 18.4196 14.6103 18.3077 14.2885 18.3077C13.9667 18.3077 13.6939 18.4196 13.4703 18.6432C13.2466 18.8669 13.1348 19.1397 13.1348 19.4615C13.1348 19.7833 13.2466 20.0561 13.4703 20.2797C13.6939 20.5034 13.9667 20.6152 14.2885 20.6152ZM20 11.5C20.3218 11.5 20.5946 11.3882 20.8183 11.1645C21.0419 10.9408 21.1538 10.6681 21.1538 10.3462C21.1538 10.0244 21.0419 9.75167 20.8183 9.528C20.5946 9.30417 20.3218 9.19225 20 9.19225C19.6782 9.19225 19.4054 9.30417 19.1818 9.528C18.9581 9.75167 18.8463 10.0244 18.8463 10.3462C18.8463 10.6681 18.9581 10.9408 19.1818 11.1645C19.4054 11.3882 19.6782 11.5 20 11.5ZM6.25 10.75H11.3848V9.25H6.25V10.75ZM6.25 14.75H11.3848V13.25H6.25V14.75ZM4.30775 19.5C3.80258 19.5 3.375 19.325 3.025 18.975C2.675 18.625 2.5 18.1974 2.5 17.6923V6.30775C2.5 5.80258 2.675 5.375 3.025 5.025C3.375 4.675 3.80258 4.5 4.30775 4.5H19.6923C20.1974 4.5 20.625 4.675 20.975 5.025C21.325 5.375 21.5 5.80258 21.5 6.30775H20C20 6.23075 19.9679 6.16025 19.9038 6.09625C19.8398 6.03208 19.7693 6 19.6923 6H4.30775C4.23075 6 4.16025 6.03208 4.09625 6.09625C4.03208 6.16025 4 6.23075 4 6.30775V17.6923C4 17.7692 4.03208 17.8398 4.09625 17.9038C4.16025 17.9679 4.23075 18 4.30775 18H9.63475V19.5H4.30775ZM14.2885 22.1152C13.5513 22.1152 12.9248 21.8573 12.4088 21.3413C11.8928 20.8253 11.6348 20.1987 11.6348 19.4615C11.6348 18.8563 11.8142 18.3211 12.173 17.8558C12.532 17.3904 12.9872 17.0802 13.5385 16.925V14.1538H19.25V12.8828C18.6987 12.7276 18.2436 12.4173 17.8848 11.952C17.5258 11.4865 17.3462 10.9512 17.3462 10.3462C17.3462 9.60908 17.6042 8.9825 18.1202 8.4665C18.6362 7.95033 19.2628 7.69225 20 7.69225C20.7372 7.69225 21.3638 7.95033 21.8798 8.4665C22.3958 8.9825 22.6538 9.60908 22.6538 10.3462C22.6538 10.9512 22.4743 11.4865 22.1152 11.952C21.7564 12.4173 21.3013 12.7276 20.75 12.8828V15.6538H15.0385V16.925C15.5898 17.0802 16.0449 17.3904 16.4038 17.8558C16.7628 18.3211 16.9423 18.8563 16.9423 19.4615C16.9423 20.1987 16.6842 20.8253 16.1683 21.3413C15.6522 21.8573 15.0257 22.1152 14.2885 22.1152Z' fill='%230F345A'/%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    vertical-align: middle;
}

.profile-icon {
    display: inline-block;
    width: 16px;
    height: 16px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='17' viewBox='0 0 16 17' fill='none'%3E%3Cpath d='M8.02499 8.49151C7.24759 8.49151 6.58212 8.21474 6.02857 7.6612C5.4749 7.10752 5.19806 6.44198 5.19806 5.66458C5.19806 4.88717 5.4749 4.2217 6.02857 3.66816C6.58212 3.11448 7.24759 2.83765 8.02499 2.83765C8.8024 2.83765 9.46787 3.11448 10.0214 3.66816C10.5751 4.2217 10.8519 4.88717 10.8519 5.66458C10.8519 6.44198 10.5751 7.10752 10.0214 7.6612C9.46787 8.21474 8.8024 8.49151 8.02499 8.49151ZM1.96729 14.6425V12.8468C1.96729 12.4513 2.07471 12.085 2.28956 11.7479C2.5044 11.4109 2.79154 11.1517 3.15096 10.9705C3.94923 10.5792 4.75457 10.2857 5.56698 10.0899C6.37938 9.8942 7.19872 9.79634 8.02499 9.79634C8.85127 9.79634 9.6706 9.8942 10.483 10.0899C11.2954 10.2857 12.1008 10.5792 12.899 10.9705C13.2585 11.1517 13.5456 11.4109 13.7604 11.7479C13.9753 12.085 14.0827 12.4513 14.0827 12.8468V14.6425H1.96729ZM3.17883 13.431H12.8712V12.8468C12.8712 12.6832 12.8238 12.5318 12.729 12.3925C12.6342 12.2533 12.5056 12.1397 12.3431 12.0516C11.6472 11.7089 10.9376 11.4492 10.2145 11.2726C9.49116 11.0961 8.76134 11.0079 8.02499 11.0079C7.28865 11.0079 6.55883 11.0961 5.83554 11.2726C5.11238 11.4492 4.40282 11.7089 3.70686 12.0516C3.54438 12.1397 3.41575 12.2533 3.32098 12.3925C3.22621 12.5318 3.17883 12.6832 3.17883 12.8468V13.431ZM8.02499 7.27997C8.46923 7.27997 8.84952 7.12179 9.16586 6.80545C9.48221 6.4891 9.64038 6.10881 9.64038 5.66458C9.64038 5.22035 9.48221 4.84006 9.16586 4.52371C8.84952 4.20736 8.46923 4.04919 8.02499 4.04919C7.58076 4.04919 7.20047 4.20736 6.88413 4.52371C6.56778 4.84006 6.40961 5.22035 6.40961 5.66458C6.40961 6.10881 6.56778 6.4891 6.88413 6.80545C7.20047 7.12179 7.58076 7.27997 8.02499 7.27997Z' fill='%230F345A'/%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    vertical-align: middle;
}

.calender-icon {
    display: inline-block;
    width: 16px;
    height: 16px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='17' height='17' viewBox='0 0 17 17' fill='none'%3E%3Cpath d='M4.51132 15.0731C4.17454 15.0731 3.88949 14.9564 3.65615 14.7231C3.42282 14.4898 3.30615 14.2047 3.30615 13.8679V4.94492C3.30615 4.60815 3.42282 4.32309 3.65615 4.08976C3.88949 3.85642 4.17454 3.73976 4.51132 3.73976H5.43432V2.32959H6.45999V3.73976H11.5113V2.32959H12.5113V3.73976H13.4343C13.7711 3.73976 14.0562 3.85642 14.2895 4.08976C14.5228 4.32309 14.6395 4.60815 14.6395 4.94492V13.8679C14.6395 14.2047 14.5228 14.4898 14.2895 14.7231C14.0562 14.9564 13.7711 15.0731 13.4343 15.0731H4.51132ZM4.51132 14.0731H13.4343C13.4857 14.0731 13.5327 14.0517 13.5753 14.0089C13.6181 13.9663 13.6395 13.9193 13.6395 13.8679V7.61159H4.30615V13.8679C4.30615 13.9193 4.32754 13.9663 4.37032 14.0089C4.41299 14.0517 4.45999 14.0731 4.51132 14.0731ZM4.30615 6.61159H13.6395V4.94492C13.6395 4.89359 13.6181 4.84659 13.5753 4.80392C13.5327 4.76114 13.4857 4.73976 13.4343 4.73976H4.51132C4.45999 4.73976 4.41299 4.76114 4.37032 4.80392C4.32754 4.84659 4.30615 4.89359 4.30615 4.94492V6.61159ZM8.97282 10.1244C8.8096 10.1244 8.67049 10.0669 8.55549 9.95192C8.4406 9.83703 8.38315 9.69792 8.38315 9.53459C8.38315 9.37137 8.4406 9.23226 8.55549 9.11726C8.67049 9.00237 8.8096 8.94492 8.97282 8.94492C9.13604 8.94492 9.27515 9.00237 9.39015 9.11726C9.50504 9.23226 9.56249 9.37137 9.56249 9.53459C9.56249 9.69792 9.50504 9.83703 9.39015 9.95192C9.27515 10.0669 9.13604 10.1244 8.97282 10.1244ZM6.30615 10.1244C6.14293 10.1244 6.00382 10.0669 5.88882 9.95192C5.77393 9.83703 5.71649 9.69792 5.71649 9.53459C5.71649 9.37137 5.77393 9.23226 5.88882 9.11726C6.00382 9.00237 6.14293 8.94492 6.30615 8.94492C6.46937 8.94492 6.60849 9.00237 6.72349 9.11726C6.83837 9.23226 6.89582 9.37137 6.89582 9.53459C6.89582 9.69792 6.83837 9.83703 6.72349 9.95192C6.60849 10.0669 6.46937 10.1244 6.30615 10.1244ZM11.6395 10.1244C11.4763 10.1244 11.3372 10.0669 11.2222 9.95192C11.1073 9.83703 11.0498 9.69792 11.0498 9.53459C11.0498 9.37137 11.1073 9.23226 11.2222 9.11726C11.3372 9.00237 11.4763 8.94492 11.6395 8.94492C11.8027 8.94492 11.9418 9.00237 12.0568 9.11726C12.1717 9.23226 12.2292 9.37137 12.2292 9.53459C12.2292 9.69792 12.1717 9.83703 12.0568 9.95192C11.9418 10.0669 11.8027 10.1244 11.6395 10.1244ZM8.97282 12.7398C8.8096 12.7398 8.67049 12.6823 8.55549 12.5673C8.4406 12.4524 8.38315 12.3133 8.38315 12.1501C8.38315 11.9868 8.4406 11.8476 8.55549 11.7328C8.67049 11.6178 8.8096 11.5603 8.97282 11.5603C9.13604 11.5603 9.27515 11.6178 9.39015 11.7328C9.50504 11.8476 9.56249 11.9868 9.56249 12.1501C9.56249 12.3133 9.50504 12.4524 9.39015 12.5673C9.27515 12.6823 9.13604 12.7398 8.97282 12.7398ZM6.30615 12.7398C6.14293 12.7398 6.00382 12.6823 5.88882 12.5673C5.77393 12.4524 5.71649 12.3133 5.71649 12.1501C5.71649 11.9868 5.77393 11.8476 5.88882 11.7328C6.00382 11.6178 6.14293 11.5603 6.30615 11.5603C6.46937 11.5603 6.60849 11.6178 6.72349 11.7328C6.83837 11.8476 6.89582 11.9868 6.89582 12.1501C6.89582 12.3133 6.83837 12.4524 6.72349 12.5673C6.60849 12.6823 6.46937 12.7398 6.30615 12.7398ZM11.6395 12.7398C11.4763 12.7398 11.3372 12.6823 11.2222 12.5673C11.1073 12.4524 11.0498 12.3133 11.0498 12.1501C11.0498 11.9868 11.1073 11.8476 11.2222 11.7328C11.3372 11.6178 11.4763 11.5603 11.6395 11.5603C11.8027 11.5603 11.9418 11.6178 12.0568 11.7328C12.1717 11.8476 12.2292 11.9868 12.2292 12.1501C12.2292 12.3133 12.1717 12.4524 12.0568 12.5673C11.9418 12.6823 11.8027 12.7398 11.6395 12.7398Z' fill='%230F345A'/%3E%3C/svg%3E") no-repeat center center;
    background-size: contain;
    vertical-align: middle;
}

.kb-title {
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

.kb-body {
    display: flex;
    gap: 20px;
    padding: 24px 20px;
}

/* grid of cards */
.kb-grid {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1.5rem;
    border-radius: 12px;
    border: 0.841px solid #EDF2F6;
    background: #FFF;
    box-shadow: 0px 3.365px 16.825px 0px rgba(131, 131, 131, 0.10);
    padding: 20px;
}

.kb-card__img {
    width: 100%;
    /* height: 154px; */
    border-radius: 10px;
    aspect-ratio: 16/9;
    object-fit: cover;
}

.kb-card__info {
    padding-top: 15px;
}

.kb-card__category {
    color: #8E96A0;
    font-family: 'Satoshi-Medium';
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 14.4px;
    /* 144% */
    text-transform: uppercase;
}

.kb-card__title {
    color: #0F345A;
    font-family: 'Satoshi-Medium';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: 26.233px;
    border-bottom: 0.5px solid #0F345A33;
    padding-bottom: 10px;
    margin-bottom: 10px;
}

.kb-card__meta {
    font-size: 0.85rem;
    color: #666;
    display: flex;
    gap: 20px;
}

/* sidebar */
.kb-sidebar {
    width: 320px;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.kb-widget {
    padding: 9px 20px;
    border-radius: 12px;
    border: 0.841px solid #EDF2F6;
    background: #FFF;
    box-shadow: 0px 3.365px 16.825px 0px rgba(131, 131, 131, 0.10);
}

.kb-widget__title {
    color: #19B3B5;
    font-family: 'Satoshi-Medium';
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
    border-bottom: 0.5px solid #0F345A33;
    padding-bottom: 6px;
    margin-bottom: 11.5px;

}

.kb-list {
    list-style: none;
    margin: 0;
    padding: 0;
}

.kb-list__item {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
    padding-bottom: 8px;
    border-bottom: 0.5px solid #0F345A33;
    padding-right: 70px;
}

.kb-list__item:last-child {
    border-bottom: none;
}

.kb-list__img {
    width: 73px;
    height: 73px;
    border-radius: 8.333px;
    object-fit: cover;
    margin-right: 0.75rem;
}

.kb-list__text {
    flex: 1;
}

.kb-list__title {
    margin: 0 0 0.25rem;
    color: #0F345A;
    font-family: 'Satoshi-Medium';
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: normal;
}

.kb-list__meta {
    color: #8E96A0;
    font-family: 'Satoshi-Medium';
    font-size: 10px;
    font-style: normal;
    font-weight: 500;
    line-height: 14.4px;
    text-transform: uppercase;
    margin: 0;
}
</style>
