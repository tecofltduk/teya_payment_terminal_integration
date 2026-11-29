/** @odoo-module */

import { _t } from "@web/core/l10n/translation";
import { Component } from "@odoo/owl";
import { getPaymentSplitChargeAmount } from "@pos_payment_split/app/split_payment_math";

export class SplitPaymentStatus extends Component {
    static template = "pos_payment_split.SplitPaymentStatus";
    static props = {
        order: Object,
        plan: { type: [Object, { value: null }], optional: true },
        formatCurrency: Function,
        terminalInProgress: Boolean,
        onStop: Function,
        onCancel: Function,
        onRetry: Function,
    };

    get progressLabel() {
        const plan = this.props.plan;
        if (!plan?.active) {
            return "";
        }
        const current = Math.min(plan.index + 1, plan.count);
        return _t("Payment %(current)s of %(total)s", {
            current: String(current),
            total: String(plan.count),
        });
    }

    get currentCharge() {
        const plan = this.props.plan;
        if (!plan?.active) {
            return 0;
        }
        return getPaymentSplitChargeAmount(
            this.props.order,
            plan,
            this.props.order.currency
        );
    }

    get showPanel() {
        return Boolean(this.props.plan?.active) || this.props.terminalInProgress;
    }

    get showStop() {
        const plan = this.props.plan;
        return (
            plan?.active &&
            (this.props.terminalInProgress ||
                ["waiting_terminal", "in_progress"].includes(plan.status))
        );
    }

    get showStopped() {
        return this.props.plan?.active && this.props.plan.status === "stopped";
    }
}
