<template>
	<span
		v-if="firstParent"
		v-tooltip="tooltip"
		class="parent-task-link"
	>
		<span
			class="parent-task-link__separator is-mirrored-rtl"
			aria-hidden="true"
		>‹</span>
		<RouterLink
			:to="{name: 'task.detail', params: {id: firstParent.id}}"
			class="parent-task-link__title"
			:aria-label="tooltip"
			draggable="false"
			@click.stop
		>
			{{ firstParent.title }}
		</RouterLink>
		<span
			v-if="parents.length > 1"
			class="parent-task-link__more"
		>
			+{{ parents.length - 1 }}
		</span>
	</span>
</template>

<script setup lang="ts">
import {computed} from 'vue'
import {useI18n} from 'vue-i18n'

type RelatedTask = {id?: number, title?: string}

const props = defineProps<{
	task: {related_tasks?: Record<string, ReadonlyArray<RelatedTask> | null> | null},
}>()

const {t} = useI18n({useScope: 'global'})

const parents = computed(() => (props.task.related_tasks?.parenttask ?? []).filter(p => typeof p.id === 'number'))
const firstParent = computed(() => parents.value[0])

const tooltip = computed(() => t('task.detail.belongsToParent', {
	parents: parents.value.map(p => p.title).join(', '),
}))
</script>

<style lang="scss" scoped>
.parent-task-link {
	display: inline-flex;
	align-items: baseline;
	gap: .25rem;
	max-inline-size: 100%;
	color: var(--grey-500);
	font-size: .9em;
	margin-inline-start: .375rem;
	vertical-align: baseline;
}

.parent-task-link__title {
	display: inline-block;
	max-inline-size: 15rem;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
	vertical-align: bottom;
	color: inherit;

	&:hover {
		text-decoration: underline;
	}
}

.parent-task-link__more,
.parent-task-link__separator {
	white-space: nowrap;
}

.parent-task-link__separator {
	display: inline-block;
}
</style>
