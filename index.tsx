/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { NavContextMenuPatchCallback } from "@api/ContextMenu";
import definePlugin from "@utils/types";
import { Menu } from "@webpack/common";

import { openTimeline } from "./TimelineModal";

export const AUTHOR = { name: "lucas.vmm", id: 418195992605884427n };

const patch: NavContextMenuPatchCallback = children => {
    children.push(
        <Menu.MenuItem
            id="vc-server-timeline"
            label="Server Timeline"
            action={openTimeline}
        />
    );
};

export default definePlugin({
    name: "ServerTimeline",
    description: "See all your servers on a timeline: when you joined each one, how long you've been there, and how many you joined per year.",
    tags: ["Servers", "Fun"],
    authors: [AUTHOR],
    searchTerms: ["servers", "joined", "history", "timeline", "stats"],

    contextMenus: {
        "guild-context": patch
    },

    toolboxActions: {
        "Server Timeline": openTimeline
    }
});
