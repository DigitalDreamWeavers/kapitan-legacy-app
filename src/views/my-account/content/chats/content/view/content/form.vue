<template>
    <div class="ap-margin">
        <form class="ap-form-stacked" @submit.prevent="submit()">
            <fieldset class="ap-fieldset">

                <ap-grid :gutter="'small'"
                    class="ap-flex-middle">
                    <div class="ap-width-expand@m">
                        <textarea class="ap-textarea ap-textarea-message"
                            placeholder="Your message here..."
                            required="true"
                            v-model="form.message"
                            style="border-radius: 10px;">
                        </textarea>
                    </div>
                    <div
                        v-if="!isLoading('index')">
                        <div class="ap-inline ap-margin-small-right">
                            <emoji-picker @emoji="insert" :search="search"
                                class="custom-emoji-container">
                                <div slot="emoji-invoker" slot-scope="{ events: { click: clickEvent } }" @click.stop="clickEvent">
                                    <button type="button" class="ap-button ap-button-text">
                                        <span style="font-size: 20px;">
                                            😄
                                        </span>
                                    </button>
                                </div>
                                <div slot="emoji-picker" slot-scope="{ emojis, insert, display }">
                                    <div class="custom-emoji-content">
                                        <!-- <div>
                                            <input type="text" v-model="search">
                                        </div> -->
                                        <div>
                                            <div v-for="(emojiGroup, category) in emojis" :key="category">
                                                <h5>{{ category }}</h5>
                                                <div>
                                                    <span
                                                    class="ap-point"
                                                    v-for="(emoji, emojiName) in emojiGroup"
                                                    :key="emojiName"
                                                    @click="insert(emoji)"
                                                    :title="emojiName"
                                                    >{{ emoji }}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </emoji-picker>
                        </div>
                        <ap-button
                            type="submit"
                            :data-tooltip="'Send'"
                            :color="'primary'"
                            :rounded="true"
                            :loading="isLoading('store')">
                            <i class="lni lni-paper-plane"></i>
                        </ap-button>
                    </div>
                </ap-grid>

            </fieldset>
        </form>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

import { Form, Toast, Socket } from '@/utils';

import EmojiPicker from 'vue-emoji-picker';
import { Emojis } from '@/utils';

export default
{
    name: 'Form',

    components:
    {
        EmojiPicker,
    },

    data()
    {
        return {
            errors: {},

            form:
            {
                message: '',
            },

            input: '',
            search: '',

        };
    },

    computed:
    {
        ...mapGetters({
            chats: 'myAccountChat/items',
            isLoading: 'myAccountChatMessage/isLoading',
        }),
    },

    methods:
    {
        ...mapActions({
            store: 'myAccountChatMessage/store',
        }),

        async submit()
        {
            this.errors = {};
            
            const response = await this.store({
                url: `/my-account/chat/${this.$route.query.chatCode}/message`,
                form: this.form,
            });

            if (response.status === 201)
            {
                this.form.message = '';

                const chat = this.chats.find(row => row.slug.code === this.$route.query.chatCode);

                if (chat)
                {
                    if (chat.last_message)
                    {
                        chat.last_message.message = response.data.message;
                        chat.last_message.sender = response.data.sender;
                    }
                    else
                    {
                        chat.last_message = response.data;
                    }
                }

                Toast.success({
                    message: 'Message sent!'
                });
            }
            else if (response.status === 422)
            {
                this.errors = response.data.errors;
            }
            else if (response.status === 403)
            {
                let message = 'Sorry, you cannot perform this action.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else if (response.status === 404)
            {
                let message = 'Data not found. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
            else
            {
                let message = 'Something went wrong. Please try again.';

                Toast.error({
                    message: response.data.error.description
                        ? response.data.error.description
                        : message,
                });
            }
        },

        // isTyping()
        // {
        //     setTimeout( async () => {
        //         await Socket.setWhisper(
        //             `my-account.conversation-message.${this.$route.query.chatCode}`,
        //             'typing',
        //             {
        //                 chatCode: this.$route.query.chatCode,
        //                 typing: true,
        //             }
        //         );
        //     }, 300);
        // },

        insert(emoji)
        {
            this.form.message += emoji;
        },

        hasError(name = null)
        {
            return Form.hasError(this.errors, name);
        },
    },
};
</script>

<style scoped>
    .custom-emoji-container {
        position: relative;
        display: inline-block;
    }
    .custom-emoji-content {
        /* display: none; */
        position: absolute;
        background-color: #f9f9f9;
        width: 300px;
        height: 300px;
        overflow-y: scroll !important;
        overflow-x: hidden;
        box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2);
        padding: 12px 16px;
        z-index: 2;
        right: 0;
    }
</style>