/** @odoo-module **/

import { FormController } from '@web/views/form/form_controller';
import { patch } from '@web/core/utils/patch';
import { _t } from "@web/core/l10n/translation";
import { ConfirmationDialog } from "@web/core/confirmation_dialog/confirmation_dialog";

patch(FormController.prototype, {
    async discard(recordId) {
       const dialogService = this.env.services.dialog;

        const confirmed = await new Promise((resolve) => {
            dialogService.add(ConfirmationDialog, {
                title: _t("Confirmation"),
                body: _t("Are you sure you want to discard the changes?"),
                confirmLabel: _t("Yes"),
                cancelLabel: _t("Cancel"),
                confirm: () => resolve(true),
                cancel: () => resolve(false),
            });
        });

        if (confirmed) {
            return super.discard();
        }
    },
});