import {describe, it, expect} from 'vitest'
import {mount} from '@vue/test-utils'
import {createRouter, createMemoryHistory} from 'vue-router'
import {createI18n} from 'vue-i18n'

import langEN from '@/i18n/lang/en.json'

import ParentTaskLink from './ParentTaskLink.vue'

function mountLink(task: InstanceType<typeof ParentTaskLink>['$props']['task']) {
	const router = createRouter({
		history: createMemoryHistory(),
		routes: [{path: '/tasks/:id', name: 'task.detail', component: {render: () => null}}],
	})
	return mount(ParentTaskLink, {
		props: {task},
		global: {
			plugins: [router, createI18n({legacy: false, locale: 'en', messages: {en: langEN}})],
			directives: {tooltip: {}},
		},
	})
}

describe('ParentTaskLink', () => {
	it('renders nothing without a parent', () => {
		expect(mountLink({related_tasks: {}}).find('.parent-task-link').exists()).toBe(false)
		expect(mountLink({related_tasks: {parenttask: null}}).find('.parent-task-link').exists()).toBe(false)
	})

	it('links to the parent task', () => {
		const wrapper = mountLink({related_tasks: {parenttask: [{id: 3, title: 'Update Integrationskurse'}]}})

		const link = wrapper.get('a')
		expect(link.text()).toBe('Update Integrationskurse')
		expect(link.attributes('href')).toBe('/tasks/3')
		expect(link.attributes('aria-label')).toBe('This task is a subtask of \'Update Integrationskurse\'')
		expect(wrapper.find('.parent-task-link__more').exists()).toBe(false)
	})

	it('shows the first parent and counts the others', () => {
		const wrapper = mountLink({related_tasks: {parenttask: [{id: 3, title: 'First'}, {id: 4, title: 'Second'}, {id: 5, title: 'Third'}]}})

		expect(wrapper.get('a').text()).toBe('First')
		expect(wrapper.get('.parent-task-link__more').text()).toBe('+2')
		expect(wrapper.get('a').attributes('aria-label')).toBe('This task is a subtask of \'First, Second, Third\'')
	})
})
