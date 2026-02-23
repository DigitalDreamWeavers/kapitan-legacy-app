<template>
    <div class="ap-animate ap-animate-fade-in">
        <div class="ap-text-center ap-margin-bottom">
            <p class="ap-text-bold ap-text-primary">
                ID CARD PREVIEW
            </p>
            <small class="ap-text-muted">
                Preview of how the ID card will appear when generated
            </small>
        </div>

        <div v-if="!isLoading('show')">
            <ap-grid :gutter="'small'">
                <!-- Front Preview -->
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <div class="card card-body ap-padding">
                        <h6 class="ap-text-center ap-text-bold">
                            <i class="bx bx-id-card ap-margin-small-right"></i>
                            FRONT SIDE
                        </h6>
                        <hr>
                        
                        <div class="id-preview-container">
                            <!-- Title with background color -->
                            <div class="id-title" 
                                :style="{ 
                                    'background-color': view.title_background_color || '#228CDB',
                                    'color': '#ffffff',
                                    'padding': '10px',
                                    'text-align': 'center',
                                    'font-weight': 'bold',
                                    'border-radius': '5px 5px 0 0'
                                }">
                                {{ content.title || 'BARANGAY IDENTIFICATION CARD' }}
                            </div>

                            <!-- ID Content Preview -->
                            <div class="id-content" style="padding: 20px; border: 2px solid #e0e0e0; border-top: none; border-radius: 0 0 5px 5px;">
                                
                                <!-- Applicant Photo Placeholder -->
                                <div v-if="options.with_applicant_photo" class="ap-text-center ap-margin-bottom">
                                    <div class="ap-avatar ap-avatar-large" style="margin: 0 auto;">
                                        <div class="ap-avatar-content" style="background-color: #f0f0f0;">
                                            <i class="bx bx-user" style="font-size: 48px; color: #999;"></i>
                                        </div>
                                    </div>
                                    <small class="ap-text-muted">Photo</small>
                                </div>

                                <!-- Sample Data -->
                                <div class="ap-margin-small-top">
                                    <p class="ap-margin-remove"><strong>Name:</strong> JUAN DELA CRUZ</p>
                                    <p class="ap-margin-remove"><strong>Address:</strong> Sample Street, Purok 1</p>
                                    
                                    <div class="ap-margin-top">
                                        <p class="ap-margin-remove" v-if="options.with_issuance_date">
                                            <small><strong>Issued:</strong> {{ new Date().toLocaleDateString() }}</small>
                                        </p>
                                        <p class="ap-margin-remove" v-if="options.with_expiration_date">
                                            <small><strong>Valid Until:</strong> {{ getExpirationPreview() }}</small>
                                        </p>
                                    </div>
                                </div>

                                <!-- Applicant Signature -->
                                <div v-if="options.with_applicant_signature" class="ap-margin-top ap-text-center">
                                    <div style="border-top: 1px solid #333; width: 150px; margin: 0 auto; padding-top: 5px;">
                                        <small>Signature</small>
                                    </div>
                                </div>
                            </div>

                            <div class="ap-margin-top ap-text-center">
                                <span class="badge bg-secondary">Template: {{ view.front || 'front.blade.php' }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Back Preview -->
                <div class="ap-width-1-1@s ap-width-1-2@m ap-width-1-2@l">
                    <div class="card card-body ap-padding">
                        <h6 class="ap-text-center ap-text-bold">
                            <i class="bx bx-id-card ap-margin-small-right"></i>
                            BACK SIDE
                        </h6>
                        <hr>
                        
                        <div class="id-preview-container">
                            <div class="id-content" style="padding: 20px; border: 2px solid #e0e0e0; border-radius: 5px; min-height: 300px;">
                                
                                <!-- Approvals Preview -->
                                <ap-grid :gutter="'small'">
                                    <!-- Left Approval -->
                                    <div class="ap-width-1-2" v-if="options.with_left_approval">
                                        <div class="ap-text-center">
                                            <div v-if="options.with_left_approval_signature" class="ap-margin-bottom">
                                                <ap-signature
                                                    v-if="idTemplate.left_signature"
                                                    :shape="'default'"
                                                    :src="idTemplate.left_signature"
                                                    :label="''" />
                                                <div v-else style="height: 60px; display: flex; align-items: center; justify-content: center; background-color: #f9f9f9; border: 1px dashed #ccc;">
                                                    <small class="ap-text-muted">Signature</small>
                                                </div>
                                            </div>
                                            <p class="ap-margin-remove ap-text-bold" style="font-size: 12px;">
                                                {{ approvals.left_approval.name || 'LEFT APPROVAL NAME' }}
                                            </p>
                                            <small>{{ approvals.left_approval.position || 'Position' }}</small>
                                        </div>
                                    </div>

                                    <!-- Right Approval -->
                                    <div class="ap-width-1-2" v-if="options.with_right_approval">
                                        <div class="ap-text-center">
                                            <div v-if="options.with_right_approval_signature" class="ap-margin-bottom">
                                                <ap-signature
                                                    v-if="idTemplate.right_signature"
                                                    :shape="'default'"
                                                    :src="idTemplate.right_signature"
                                                    :label="''" />
                                                <div v-else style="height: 60px; display: flex; align-items: center; justify-content: center; background-color: #f9f9f9; border: 1px dashed #ccc;">
                                                    <small class="ap-text-muted">Signature</small>
                                                </div>
                                            </div>
                                            <p class="ap-margin-remove ap-text-bold" style="font-size: 12px;">
                                                {{ approvals.right_approval.name || 'RIGHT APPROVAL NAME' }}
                                            </p>
                                            <small>{{ approvals.right_approval.position || 'Position' }}</small>
                                        </div>
                                    </div>
                                </ap-grid>

                                <!-- Emergency Contact or Other Info -->
                                <div class="ap-margin-top">
                                    <hr>
                                    <p class="ap-text-center ap-margin-remove">
                                        <small class="ap-text-muted">
                                            In case of emergency, please contact:<br>
                                            Barangay Hall - Contact Number
                                        </small>
                                    </p>
                                </div>
                            </div>

                            <div class="ap-margin-top ap-text-center">
                                <span class="badge bg-secondary">Template: {{ view.back || 'back.blade.php' }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </ap-grid>

            <!-- Template Information -->
            <div class="ap-margin-top">
                <div class="card card-body ap-padding">
                    <p class="ap-text-bold ap-text-primary ap-margin-remove">
                        <i class="bx bx-info-circle ap-margin-small-right"></i>
                        Template Information
                    </p>
                    <hr>
                    <ul class="ap-list ap-list-divider">
                        <li>
                            <strong>Barangay:</strong> {{ idTemplate.barangay.barangay.name }}
                        </li>
                        <li>
                            <strong>Domain:</strong> {{ idTemplate.registered_domain.name }}
                        </li>
                        <li>
                            <strong>Index File:</strong> {{ view.index || 'index.blade.php' }}
                        </li>
                        <li>
                            <strong>Header File:</strong> {{ view.header || 'header.blade.php' }}
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <div v-else class="ap-text-center ap-margin-large">
            <ap-placeholder :size="'large'" />
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default
{
    computed:
    {
        ...mapGetters({
            idTemplate: 'myBarangayIDTemplate/selected',
            isLoading: 'myBarangayIDTemplate/isLoading',
        }),

        view()
        {
            return this.idTemplate.view || {};
        },

        content()
        {
            return this.idTemplate.content || {};
        },

        options()
        {
            return this.idTemplate.options || {};
        },

        approvals()
        {
            return this.idTemplate.approvals || {
                left_approval: {},
                right_approval: {}
            };
        },
    },

    methods:
    {
        getExpirationPreview()
        {
            if (!this.options.with_expiration_date) return '';

            if (this.options.expiration_date.default === 'months')
            {
                const months = this.options.expiration_date.months || 12;
                const date = new Date();
                date.setMonth(date.getMonth() + parseInt(months));
                return date.toLocaleDateString();
            }
            else if (this.options.expiration_date.default === 'specific' && this.options.expiration_date.specific)
            {
                return new Date(this.options.expiration_date.specific).toLocaleDateString();
            }

            return 'Not set';
        },
    },
};
</script>

<style scoped>
.id-preview-container {
    max-width: 400px;
    margin: 0 auto;
}

.id-title {
    font-size: 14px;
    letter-spacing: 1px;
}

.id-content p {
    font-size: 13px;
}
</style>
