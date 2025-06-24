<template>
    <div class="ap-animate ap-animate-fade-in ap-margin-top">
        <p class="ap-text-bold ap-text-italic">
            NOTE:
        </p>
        <ul class="ap-list ap-margin-small-left">
            <li>
                <p>
                    If <span class="ap-text-bold">OWNER</span> is a registered resident, kindly search for his/her record.
                </p>
            </li>
            <li>
                <p>
                    If no record to be found, click <span class="ap-text-bold ap-text-italic">CREATE NEW RESIDENT</span> button.
                </p>
                
            </li>
        </ul>

        <ap-grid :gutter="'small'"
            class="ap-flex-middle ap-margin-top">
            <div class="ap-width-expand">
                <ap-autocomplete
                    type="search"
                    :label="'Search a Resident name'"
                    :loading="loading"
                    :isOpen.sync="autocompleteOpen"
                    :doneTyping="search"
                    :onSelect="select"
                    :items="result"
                    v-model="keyword"
                    :placeholder="'ex. JUAN DELA CRUZ'"/>
            </div>
            <div v-if="loading">
                <div class="ap-loader ap-loader-small ap-margin-small-bottom"></div>
            </div>
        </ap-grid>

        <div class="ap-margin-small-top">
            <div v-if="hasResident">
                <p class="ap-margin-remove ap-text-italic">
                    Selected Resident:
                </p>
                
                <ap-grid :gutter="'small'"
                    class="ap-flex-middle ap-margin-top">
                    <div class="ap-width-expand">
                        <ap-grid :gutter="'small'">
                            <div class="ap-width-fit-content">
                                <ap-avatar
                                    :shape="'default'"
                                    :size="'medium'"
                                    :label="resident.last_name[0]"
                                    :src="resident.photo" />
                            </div>
                            <div class="ap-width-expand">
                                <h4 class="ap-text-bold ap-margin-remove">
                                    {{fullName}}
                                </h4>
                                <div class="ap-margin-xsmall-top">
                                    <span class="label label-info ap-margin-xsmall-right"
                                        style="font-size: 12px;">
                                        {{resident.barangay.name}}
                                    </span>
                                    <span class="label label-default">
                                        {{resident.city.name}}, {{resident.province.name}}
                                    </span>
                                </div>
                            </div>
                        </ap-grid>
                    </div>
                    <div class="ap-text-right@m">
                        <ap-button
                            :color="'danger'"
                            :size="'small'"
                            :outline="true"
                            @click="onRemove()">
                            <i class="ti-close"></i>
                        </ap-button>
                    </div>
                </ap-grid>
            </div>
            <p class="ap-text-italic ap-margin-remove"
                v-else>
                No selected resident yet
            </p>
        </div>

        <div class="ap-margin-small-top">
            <small class="ap-text-bold ap-text-danger"
                v-if="hasError('residentCode')">
                <i class="bx bx-info-circle ap-margin-xsmall-right"></i>
                {{errors.residentCode[0]}}
            </small>
        </div>
    </div>
</template>

<script>
import Http from '@/services';

export default
{
    data()
    {
        return {
            keyword: '',
            loading: false,
            autocompleteOpen: false,
            result: [],
        };
    },

    computed:
    {
        errors:
        {
            get()
            {
                return this.$parent.$parent.$data.errors;
            },

            set(value)
            {
                this.$parent.$parent.$data.errors = value;
            },
        },

        form()
        {
            return this.$parent.$parent.$data.form;
        },

        resident()
        {
            return this.$parent.$parent.$data.resident;
        },

        hasResident()
        {
            return Object.keys(this.resident).length > 0;
        },

        fullName()
        {
            return `${this.resident.last_name}, ${this.resident.first_name} ${this.resident.middle_name ? this.resident.middle_name : ''}`;
        },
    },

    methods:
    {
        async search(isFirst = false)
        {
            this.loading = true;

            this.result = [];

            const response = await Http.get(`/establishment/residents?search=${this.keyword}`);

            this.loading = false;
            
            if (response.status === 200)
            {
                const items = [];

                if (response.data.data.length)
                {
                    response.data.data.forEach((row) =>
                    {
                        const item = {};
                        item.title = `${row.last_name}, ${row.first_name} ${row.middle_name ? row.middle_name: ''}`;
                        item.label = `${row.barangay.name} | ${row.city.name}, ${row.province.name}`;
                        item.data = row;
                        items.push(item);
                    });
                }

                this.result = items;

                this.autocompleteOpen = true;
            }
            else
            {
                console.error('No result');
            }
        },

        select(item)
        {
            this.errors = {};

            const data = item.data;

            this.keyword = `${data.last_name}, ${data.first_name} ${data.middle_name ? data.middle_name: ''}`;

            this.form.residentCode = data.slug.code;

            this.$parent.$parent.$data.resident = data;
        },

        onRemove()
        {
            this.keyword = '';
            this.form.residentCode = '';
            this.$parent.$parent.$data.resident = {};
        },

        hasError(name = null)
        {
            return this.$parent.hasError(name);
        },
    },
};
</script>
