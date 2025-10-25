<template>
    <div class="top-header">
        <div class="header-bar flex justify-between">
            <div class="flex items-center space-x-1">
                <router-link to="/" class="xl:hidden block me-2">
                    <img :src="logoIcon" class="md:hidden block" alt=""/>
                    <span class="md:block hidden">
                        <img :src="logoDark" class="inline-block dark:hidden" alt=""/>
                        <img :src="logoLight" class="hidden dark:inline-block" alt=""/>
                    </span>
                </router-link>

                
                <router-link @click="handlerClick" id="close-sidebar" class="h-8 w-8 inline-flex items-center justify-center tracking-wide align-middle duration-500 text-[20px] text-center bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-100 dark:border-gray-800 text-slate-900 dark:text-white rounded-md" to="#">
                    <i data-feather="menu" class="h-4 w-4"></i>
                </router-link>
                
                <div class="ps-1.5">
                    <div class="form-icon relative sm:block hidden">
                        <i class="mdi mdi-magnify absolute top-1/2 -translate-y-1/2 mt-[1px] start-3"></i>
                        <input type="text" class="form-input w-56 py-2 px-3 !ps-9 !h-8 bg-transparent dark:bg-slate-900 dark:text-slate-200 rounded-md outline-none border !border-gray-200 dark:!border-gray-800 focus:ring-0" name="s" id="searchItem" placeholder="Search...">
                    </div>
                </div>
            </div>

            <ul class="list-none mb-0 space-x-1">
                <li class="dropdown inline-block relative">
                    <button ref="dropdownToggle" @click="dropdownOpen = !dropdownOpen" class="dropdown-toggle h-8 w-8 inline-flex items-center justify-center tracking-wide align-middle duration-500 text-[20px] text-center bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-100 dark:border-gray-800 text-slate-900 dark:text-white rounded-md" type="button">
                        <img :src="flag1" class="h-6 w-6 rounded-md" alt=""/>
                    </button>

                    <div class="dropdown-menu absolute end-0 m-0 mt-4 z-10 w-36 rounded-md overflow-hidden bg-white dark:bg-slate-900 shadow-sm shadow-gray-200 dark:shadow-gray-700" v-show="dropdownOpen">
                        <ul class="list-none py-2 text-start">
                            <li class="my-1">
                                <router-link to="" class="flex items-center text-[15px] font-medium py-1.5 px-4 dark:text-white/70 hover:text-green-600 dark:hover:text-white">
                                    <img :src="flag2" class="h-6 w-6 rounded-md me-2 shadow-sm shadow-gray-200 dark:shadow-gray-700" alt=""/> German
                                </router-link>
                            </li>
                            <li class="my-1">
                                <router-link to="" class="flex items-center text-[15px] font-medium py-1.5 px-4 dark:text-white/70 hover:text-green-600 dark:hover:text-white">
                                    <img :src="flag3" class="h-6 w-6 rounded-md me-2 shadow-sm shadow-gray-200 dark:shadow-gray-700" alt=""/> Italian
                                </router-link>
                            </li>
                            <li class="my-1">
                                <router-link to="" class="flex items-center text-[15px] font-medium py-1.5 px-4 dark:text-white/70 hover:text-green-600 dark:hover:text-white">
                                    <img :src="flag4" class="h-6 w-6 rounded-md me-2 shadow-sm shadow-gray-200 dark:shadow-gray-700" alt=""/> Russian
                                </router-link>
                            </li>
                            <li class="my-1">
                                <router-link to="" class="flex items-center text-[15px] font-medium py-1.5 px-4 dark:text-white/70 hover:text-green-600 dark:hover:text-white">
                                    <img :src="flag5" class="h-6 w-6 rounded-md me-2 shadow-sm shadow-gray-200 dark:shadow-gray-700" alt=""/> Spanish
                                </router-link>
                            </li>
                        </ul>
                    </div>
                </li>

                <li class="dropdown inline-block relative">
                    <button ref="dropdownToggle2" @click="dropdownOpen2 = !dropdownOpen2" class="dropdown-toggle h-8 w-8 inline-flex items-center justify-center tracking-wide align-middle duration-500 text-[20px] text-center bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-100 dark:border-gray-800 text-slate-900 dark:text-white rounded-md" type="button">
                        <i data-feather="bell" class="h-4 w-4"></i>
                        <span class="absolute top-0 end-0 flex items-center justify-center bg-red-600 text-white text-[10px] font-bold rounded-md w-2 h-2 after:content-[''] after:absolute after:h-2 after:w-2 after:bg-red-600 after:top-0 after:end-0 after:rounded-md after:animate-ping"></span>
                    </button>
                    <div class="dropdown-menu absolute end-0 m-0 mt-4 z-10 w-64 rounded-md overflow-hidden bg-white dark:bg-slate-900 shadow-sm shadow-gray-200 dark:shadow-gray-700" v-show="dropdownOpen2">
                        <span class="px-4 py-4 flex justify-between">
                            <span class="font-semibold">Notifications</span>
                            <span class="flex items-center justify-center bg-red-600/20 text-red-600 text-[10px] font-bold rounded-md w-5 max-h-5 ms-1">3</span>
                        </span>
                        <ul class="py-2 text-start h-64 border-t border-gray-100 dark:border-gray-800" data-simplebar>
                            <li>
                                <router-link to="#!" class="block font-medium py-1.5 px-4">
                                    <div class="flex items-center">
                                        <div class="h-10 w-10 rounded-md shadow-sm shadow-green-600/10 shadow-gray-200 dark:shadow-gray-700 bg-green-600/10 dark:bg-slate-800 text-green-600 dark:text-white flex items-center justify-center">
                                            <i data-feather="shopping-cart" class="h-4 w-4"></i>
                                        </div>
                                        <div class="ms-2">
                                            <span class="text-[15px] font-medium block">Order Complete</span>
                                            <small class="text-slate-400">15 min ago</small>
                                        </div>
                                    </div>
                                </router-link>
                            </li>
                            <li>
                                <router-link to="#" class="block font-medium py-1.5 px-4">
                                    <div class="flex items-center">
                                        <img :src="client4" class="h-10 w-10 rounded-md shadow-sm shadow-gray-200 dark:shadow-gray-700" alt=""/>
                                        <div class="ms-2">
                                            <span class="text-[15px] font-medium block"><span class="font-semibold">Message</span> from Luis</span>
                                            <small class="text-slate-400">1 hour ago</small>
                                        </div>
                                    </div>
                                </router-link>
                            </li>
                            <li>
                                <router-link to="#!" class="block font-medium py-1.5 px-4">
                                    <div class="flex items-center">
                                        <div class="h-10 w-10 rounded-md shadow-sm shadow-green-600/10  dark:shadow-gray-700 bg-green-600/10 dark:bg-slate-800 text-green-600 dark:text-white flex items-center justify-center">
                                            <i data-feather="dollar-sign" class="h-4 w-4"></i>
                                        </div>
                                        <div class="ms-2">
                                            <span class="text-[15px] font-medium block"><span class="font-semibold">One Refund Request</span></span>
                                            <small class="text-slate-400">2 hour ago</small>
                                        </div>
                                    </div>
                                </router-link>
                            </li>
                            <li>
                                <router-link to="#!" class="block font-medium py-1.5 px-4">
                                    <div class="flex items-center">
                                        <div
                                            class="h-10 w-10 rounded-md shadow-sm shadow-green-600/10 dark:shadow-gray-700 bg-green-600/10 dark:bg-slate-800 text-green-600 dark:text-white flex items-center justify-center">
                                            <i data-feather="truck" class="h-4 w-4"></i>
                                        </div>
                                        <div class="ms-2">
                                            <span class="text-[15px] font-medium block">Deliverd your Order</span>
                                            <small class="text-slate-400">Yesterday</small>
                                        </div>
                                    </div>
                                </router-link>
                            </li>
                            <li>
                                <router-link to="#!" class="block font-medium py-1.5 px-4">
                                    <div class="flex items-center">
                                        <img :src="client5" class="h-10 w-10 rounded-md shadow-sm shadow-gray-200 dark:shadow-gray-700" alt=""/>
                                        <div class="ms-2">
                                            <span class="text-[15px] font-medium block"><span class="font-semibold">Cally</span> started following you</span>
                                            <small class="text-slate-400">2 days ago</small>
                                        </div>
                                    </div>
                                </router-link>
                            </li>
                        </ul>
                    </div>
                </li>

                <li class="dropdown inline-block relative">
                    <button ref="dropdownToggle3" @click="dropdownOpen3 = !dropdownOpen3" class="dropdown-toggle items-center" type="button">
                        <span class="h-8 w-8 inline-flex items-center justify-center tracking-wide align-middle duration-500 text-[20px] text-center bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-100 dark:border-gray-800 text-slate-900 dark:text-white rounded-md">
                            <img :src="client6" class="rounded-md" alt=""/></span>
                    </button>

                    <div class="dropdown-menu absolute end-0 m-0 mt-4 z-10 w-44 rounded-md overflow-hidden bg-white dark:bg-slate-900 shadow-sm shadow-gray-200 dark:shadow-gray-700"
                        v-show="dropdownOpen3">
                        <ul class="py-2 text-start">
                            <li>
                                <router-link to="/profile" class="block py-1 px-4 dark:text-white/70 hover:text-green-600 dark:hover:text-white">
                                    <i class="mdi mdi-account-outline me-2"></i>Profile
                                </router-link>
                            </li>
                            <li>
                                <router-link to="/chat" class="block py-1 px-4 dark:text-white/70 hover:text-green-600 dark:hover:text-white">
                                    <i class="mdi mdi-chat-outline me-2"></i>Chat
                                </router-link>
                            </li>
                            <li>
                                <router-link to="/profile-setting" class="block py-1 px-4 dark:text-white/70 hover:text-green-600 dark:hover:text-white">
                                    <i class="mdi mdi-cog-outline me-2"></i>Settings</router-link>
                            </li>
                            <li class="border-t border-gray-100 dark:border-gray-800 my-2"></li>
                            <li>
                                <router-link to="/lock-screen" class="block py-1 px-4 dark:text-white/70 hover:text-green-600 dark:hover:text-white"><i class="mdi mdi-lock-outline me-2"></i>Lockscreen
                                </router-link>
                            </li>
                            <li>
                                <router-link to="/login" class="block py-1 px-4 dark:text-white/70 hover:text-green-600 dark:hover:text-white">
                                    <i class="mdi mdi-logout me-2"></i>Logout
                                </router-link>
                            </li>
                        </ul>
                    </div>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted,defineProps } from 'vue';
import feather from 'feather-icons';
import logoIcon from '@/assets/images/logo-icon-32.png'
import logoDark from '@/assets/images/logo-dark.png'
import logoLight from '@/assets/images/logo-light.png'
import flag1 from '@/assets/images/flags/usa.png'
import flag2 from '@/assets/images/flags/germany.png'
import flag3 from '@/assets/images/flags/italy.png'
import flag4 from '@/assets/images/flags/russia.png'
import flag5 from '@/assets/images/flags/spain.png'
import client4 from '@/assets/images/client/04.jpg'
import client5 from '@/assets/images/client/05.jpg'
import client6 from '@/assets/images/client/06.jpg'

defineProps(['handlerClick']);

const dropdownOpen = ref(false);
const dropdownOpen2 = ref(false);
const dropdownOpen3 = ref(false);

const dropdownToggle = ref(null);
const dropdownToggle2 = ref(null);
const dropdownToggle3 = ref(null);

const handleClickOutside = (event) => {
  if (dropdownToggle.value && !dropdownToggle.value.contains(event.target)) {
    dropdownOpen.value = false;
  }
};

const handleClickOutside2 = (event) => {
  if (dropdownToggle2.value && !dropdownToggle2.value.contains(event.target)) {
    dropdownOpen2.value = false;
  }
};

const handleClickOutside3 = (event) => {
  if (dropdownToggle3.value && !dropdownToggle3.value.contains(event.target)) {
    dropdownOpen3.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  document.addEventListener('click', handleClickOutside2);
  document.addEventListener('click', handleClickOutside3);
  feather.replace();
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
  document.removeEventListener('click', handleClickOutside2);
  document.removeEventListener('click', handleClickOutside3);
});
</script>

<style lang="scss" scoped></style>