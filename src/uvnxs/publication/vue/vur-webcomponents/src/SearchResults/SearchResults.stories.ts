import type { Meta, StoryObj } from '@storybook/vue3-vite';
import { expect, userEvent, within } from 'storybook/test';
import SearchResults from './SearchResults.ce.vue';
import searchFixtures from '../stories/search-results.json';
import {
    fachbereicheOptions,
    sachgebieteOptions,
    rubrikenOptions,
} from '../stories/search-options';

const documents = searchFixtures.map(({ ...document }) => document);
const highlightsByEndpoint = new Map(
    searchFixtures.map(({ url, matches }) => [`${url}/@search_highlights`, matches])
);

const meta = {
    title: 'VUR/Search results',
    component: SearchResults,
    tags: ['autodocs'],
    args: {
        searchResults: JSON.stringify(documents),
        filterHeading: 'Dokumente filtern',
        hideRelevance: false,
        fachbereicheOptions: JSON.stringify(fachbereicheOptions),
        sachgebieteOptions: JSON.stringify(sachgebieteOptions),
        rubrikenOptions: JSON.stringify(rubrikenOptions),
        rubriken: [],
        fachbereiche: [],
        sachgebiete: [],
    },
    argTypes: {
        searchResults: { control: 'text' },
        query: { control: 'text' },
        pageSize: { control: 'text' },
        filterHeading: { control: 'text' },
        hideRelevance: { control: 'boolean' },
        fachbereicheOptions: { control: 'text' },
        sachgebieteOptions: { control: 'text' },
        rubrikenOptions: { control: 'text' },
        rubriken: { control: 'object' },
        fachbereiche: { control: 'object' },
        sachgebiete: { control: 'object' },
    },
    beforeEach: () => {
        const originalFetch = window.fetch;
        window.fetch = async (input, init) => {
            const url = new URL(input instanceof Request ? input.url : input, window.location.href);
            const method = init?.method ?? (input instanceof Request ? input.method : 'GET');
            const endpoint = url.origin + url.pathname;
            const highlights = highlightsByEndpoint.get(endpoint);

            if (method.toUpperCase() !== 'GET' || !highlights) {
                return originalFetch.call(window, input, init);
            }

            const query = (url.searchParams.get('query') ?? url.searchParams.get('SearchableText'))
                ?.trim()
                .toLowerCase();
            const matches = highlights
                .filter(
                    ({ snippet, start, end }) => snippet.slice(start, end).toLowerCase() === query
                )
                .map((match) => ({ ...match, mark_start: match.start, mark_end: match.end }));

            const delayMs = 1500 + Math.floor(Math.random() * 4000);
            await new Promise((resolve) => window.setTimeout(resolve, delayMs));
            return Response.json({ '@id': endpoint, matches });
        };

        return () => {
            window.fetch = originalFetch;
        };
    },
    // A fresh mount keeps the imperative multiselect controls in sync with args.
    render: (args) => ({
        components: { SearchResults },
        setup: () => ({ args, storyKey: () => JSON.stringify(args) }),
        template: '<SearchResults :key="storyKey()" v-bind="args" />',
    }),
} satisfies Meta<typeof SearchResults>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};

export const WithQuery: Story = {
    args: { query: 'Taucherarbeiten' },
};

const paginationDocuments = [
    ...documents,
    ...[2, 3].flatMap((copy) =>
        documents.map((document) => ({
            ...document,
            uid: `${document.uid}-${copy}`,
            title: `${document.title} (${copy})`,
        }))
    ),
].slice(0, 25);

export const Pagination: Story = {
    args: { searchResults: JSON.stringify(paginationDocuments) },
};

export const CustomPageSize: Story = {
    args: { pageSize: '4' },
};

export const ManyPages: Story = {
    args: {
        searchResults: JSON.stringify(
            Array.from({ length: 45 }, (_, index) =>
                documents.map((document) => ({
                    ...document,
                    score: 1,
                    uid: `${document.uid}-${index + 1}`,
                    title: `${document.title} (${index + 1})`,
                }))
            ).flat()
        ),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const pagination = within(canvas.getByRole('navigation', { name: 'Seitennavigation' }));
        const first = pagination.getByRole('button', { name: 'Erste Seite' });
        const previous = pagination.getByRole('button', { name: 'Vorherige Seite' });
        const next = pagination.getByRole('button', { name: 'Nächste Seite' });
        const last = pagination.getByRole('button', { name: 'Letzte Seite' });

        await expect(first).toBeDisabled();
        await expect(previous).toBeDisabled();
        await expect(pagination.getByText('…')).toBeVisible();
        await userEvent.click(pagination.getByRole('button', { name: 'Seite 5' }));
        await userEvent.click(next);
        await expect(pagination.getByRole('button', { name: 'Seite 6' })).toHaveAttribute(
            'aria-current',
            'page'
        );
        await expect(pagination.getAllByText('…')).toHaveLength(2);
        await expect(canvas.getByRole('heading', { name: 'Taucher-Dienstbuch (6)' })).toBeVisible();

        await userEvent.click(last);
        await expect(pagination.getByRole('button', { name: 'Seite 45' })).toHaveAttribute(
            'aria-current',
            'page'
        );
        await expect(next).toBeDisabled();
        await expect(last).toBeDisabled();
        await userEvent.click(previous);
        await expect(pagination.getByRole('button', { name: 'Seite 44' })).toHaveAttribute(
            'aria-current',
            'page'
        );
        await userEvent.click(first);
        await expect(first).toBeDisabled();
    },
};

export const FolderView: Story = {
    args: { hideRelevance: true, rubrikenOptions: undefined },
};
export const Empty: Story = { args: { searchResults: '[]' } };
export const Bauwesen: Story = { args: { fachbereiche: ['Bauwesen'] } };
export const WithoutRubrikFilter: Story = { args: { rubrikenOptions: undefined } };
export const CustomElement: Story = {
    tags: ['!autodocs'],
    render: (args) => ({
        setup: () => ({ args, storyKey: () => JSON.stringify(args) }),
        template: '<search-results :key="storyKey()" v-bind="args" />',
    }),
    beforeEach: async () => {
        await import('../main.ce');
    },
};
