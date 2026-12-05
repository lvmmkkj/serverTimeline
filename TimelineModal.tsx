/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import "./styles.css";

import { classNameFactory } from "@utils/css";
import { copyWithToast } from "@utils/discord";
import { Guild, RenderModalProps } from "@vencord/discord-types";
import { GuildStore, IconUtils, Modal, NavigationRouter, openModal, SnowflakeUtils, useMemo, UserStore, useState } from "@webpack/common";

const cl = classNameFactory("vc-tl-");

export function openTimeline() {
    openModal(props => <TimelineModal modalProps={props} />);
}

type Sort = "joined-old" | "joined-new" | "created-old" | "name";

const SORTS: [Sort, string][] = [
    ["joined-old", "Joined (oldest)"],
    ["joined-new", "Joined (newest)"],
    ["created-old", "Server age"],
    ["name", "Name"]
];

interface Entry {
    guild: Guild;
    joined: number | null;
    created: number;
    owner: boolean;
}

function duration(diff: number) {
    const days = Math.floor(diff / 86_400_000);
    const years = Math.floor(days / 365);
    const months = Math.min(11, Math.floor((days % 365) / 30.44));
    const parts: string[] = [];
    if (years) parts.push(`${years}y`);
    if (months) parts.push(`${months}mo`);
    if (!years) parts.push(`${days % 30}d`);
    return parts.join(" ");
}

const date = (ms: number) => new Date(ms).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

function collect(): Entry[] {
    const me = UserStore.getCurrentUser();
    return GuildStore.getGuildsArray().map(guild => ({
        guild,
        joined: guild.joinedAt ? new Date(guild.joinedAt).getTime() : null,
        created: SnowflakeUtils.extractTimestamp(guild.id),
        owner: guild.ownerId === me.id
    }));
}

function sortEntries(entries: Entry[], sort: Sort) {
    const list = [...entries];
    const joined = (e: Entry) => e.joined ?? Infinity;
    switch (sort) {
        case "joined-old": return list.sort((a, b) => joined(a) - joined(b));
        case "joined-new": return list.sort((a, b) => joined(b) - joined(a));
        case "created-old": return list.sort((a, b) => a.created - b.created);
        case "name": return list.sort((a, b) => a.guild.name.localeCompare(b.guild.name));
    }
}

function Stat({ label, value }: { label: string; value: string | number; }) {
    return (
        <div className={cl("stat")}>
            <span className={cl("stat-value")}>{value}</span>
            <span className={cl("stat-label")}>{label}</span>
        </div>
    );
}

function YearChart({ entries }: { entries: Entry[]; }) {
    const counts = new Map<number, number>();
    for (const e of entries) {
        if (!e.joined) continue;
        const year = new Date(e.joined).getFullYear();
        counts.set(year, (counts.get(year) ?? 0) + 1);
    }
    const years = [...counts.keys()].sort();
    if (!years.length) return null;

    const allYears: number[] = [];
    for (let y = years[0]; y <= years[years.length - 1]; y++) allYears.push(y);
    const max = Math.max(...counts.values());

    return (
        <section className={cl("section")}>
            <h3 className={cl("section-title")}>Servers joined per year</h3>
            <div className={cl("chart")}>
                {allYears.map(y => {
                    const n = counts.get(y) ?? 0;
                    return (
                        <div key={y} className={cl("bar-col")} title={`${y}: ${n} server${n === 1 ? "" : "s"}`}>
                            <span className={cl("bar-count")}>{n || ""}</span>
                            <div className={cl("bar")} style={{ height: `${(n / max) * 100}%` }} />
                            <span className={cl("bar-year")}>{String(y).slice(2)}</span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

function TimelineModal({ modalProps }: { modalProps: RenderModalProps; }) {
    const entries = useMemo(collect, []);
    const [sort, setSort] = useState<Sort>("joined-old");
    const sorted = useMemo(() => sortEntries(entries, sort), [entries, sort]);

    const withJoin = entries.filter(e => e.joined) as (Entry & { joined: number; })[];
    const oldest = withJoin.reduce<typeof withJoin[0] | null>((a, e) => !a || e.joined < a.joined ? e : a, null);
    const newest = withJoin.reduce<typeof withJoin[0] | null>((a, e) => !a || e.joined > a.joined ? e : a, null);
    const thisYear = withJoin.filter(e => new Date(e.joined).getFullYear() === new Date().getFullYear()).length;
    const avgStay = withJoin.length ? withJoin.reduce((s, e) => s + (Date.now() - e.joined), 0) / withJoin.length : 0;
    const owned = entries.filter(e => e.owner).length;

    const summary = [
        `📅 **My Discord server timeline**: ${entries.length} servers`,
        oldest ? `Oldest: **${oldest.guild.name}** (joined ${date(oldest.joined)}, ${duration(Date.now() - oldest.joined)} ago)` : null,
        newest ? `Newest: **${newest.guild.name}** (joined ${date(newest.joined)})` : null,
        `Joined this year: ${thisYear} · Average stay: ${duration(avgStay)} · Servers I own: ${owned}`
    ].filter(Boolean).join("\n");

    const jump = (guild: Guild) => {
        modalProps.onClose();
        NavigationRouter.transitionToGuild(guild.id);
    };

    return (
        <Modal
            {...modalProps}
            size="lg"
            title="Server Timeline"
            subtitle="Click a server to open it."
            actions={[
                { text: "Copy summary", variant: "secondary", onClick: () => copyWithToast(summary, "Summary copied!") },
                { text: "Close", variant: "primary", onClick: modalProps.onClose }
            ]}
        >
            <div className={cl("content")}>
                <div className={cl("stats")}>
                    <Stat label="Servers" value={entries.length} />
                    <Stat label="Joined this year" value={thisYear} />
                    <Stat label="Average stay" value={duration(avgStay)} />
                    <Stat label="You own" value={owned} />
                </div>

                {oldest && newest && (
                    <div className={cl("stats")}>
                        <Stat label={`Oldest: ${oldest.guild.name}`} value={duration(Date.now() - oldest.joined)} />
                        <Stat label={`Newest: ${newest.guild.name}`} value={date(newest.joined)} />
                    </div>
                )}

                <YearChart entries={entries} />

                <section className={cl("section")}>
                    <div className={cl("sorts")}>
                        {SORTS.map(([id, label]) => (
                            <button key={id} className={cl("sort", { active: sort === id })} onClick={() => setSort(id)}>{label}</button>
                        ))}
                    </div>

                    <div className={cl("list")}>
                        {sorted.map((e, i) => {
                            const icon = e.guild.icon && IconUtils.getGuildIconURL({ id: e.guild.id, icon: e.guild.icon, canAnimate: false, size: 64 });
                            return (
                                <button key={e.guild.id} className={cl("row")} onClick={() => jump(e.guild)}>
                                    <span className={cl("rank")}>{i + 1}</span>
                                    {icon
                                        ? <img className={cl("icon")} src={icon} alt="" />
                                        : <div className={cl("icon", "acronym")}>{e.guild.name.slice(0, 2)}</div>}
                                    <div className={cl("row-text")}>
                                        <span className={cl("row-name")}>{e.owner && "👑 "}{e.guild.name}</span>
                                        <span className={cl("row-sub")}>
                                            {e.joined ? `Joined ${date(e.joined)} · member for ${duration(Date.now() - e.joined)}` : "Join date unknown"}
                                        </span>
                                    </div>
                                    <span className={cl("row-created")} title="Server created">Created {date(e.created)}</span>
                                </button>
                            );
                        })}
                    </div>
                </section>
            </div>
        </Modal>
    );
}
