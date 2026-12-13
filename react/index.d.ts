import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from 'react';

export interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
    size?: 'sm' | 'md' | 'lg';
    block?: boolean;
}

export function Button(props: ButtonProps): ReactElement;


export function Text(props: ComponentPropsWithoutRef<'p'> & {
    as?: 'p' | 'span' | 'div' | 'label' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
    variant?: 'body' | 'caption' | 'label' | 'title' | 'display';
    muted?: boolean;
    htmlFor?: string;
}): ReactElement;

export function Badge(props: ComponentPropsWithoutRef<'span'> & {
    variant?: 'neutral' | 'success' | 'warning' | 'caution' | 'danger' | 'info';
    appearance?: 'soft' | 'solid' | 'outline';
}): ReactElement;

export function Card(props: ComponentPropsWithoutRef<'section'> & {
    header?: ReactNode;
    footer?: ReactNode;
}): ReactElement;

interface FieldProps {
    label?: string;
    hint?: string;
    error?: string;
    fieldClassName?: string;
}

export function Input(props: Omit<ComponentPropsWithoutRef<'input'>, 'children'> & FieldProps & { leading?: ReactNode; trailing?: ReactNode }): ReactElement;
export function Select(props: ComponentPropsWithoutRef<'select'> & FieldProps & { leading?: ReactNode; trailing?: ReactNode }): ReactElement;
export function Textarea(props: ComponentPropsWithoutRef<'textarea'> & FieldProps): ReactElement;

export function AppShell(props: ComponentPropsWithoutRef<'div'> & {
    variant?: 'flat' | 'inset';
    workArea?: ReactNode;
    workAreaLabel?: string;
    workAreaResizable?: boolean;
    workAreaDefaultWidth?: number;
    workAreaMinWidth?: number;
    workAreaMaxWidth?: number;
    workAreaResizeLabel?: string;
    brand?: ReactNode;
    brandActions?: ReactNode;
    actions?: ReactNode;
    navigation?: ReactNode;
    contextNavigation?: ReactNode;
    mobileNavigation?: ReactNode;
    heading?: ReactNode;
    breadcrumbs?: ReactNode;
    contentId?: string;
    navigationLabel?: string;
    contextLabel?: string;
    menuLabel?: string;
    skipLabel?: string;
    sidebarCollapsed?: boolean;
    onSidebarCollapsedChange?: (collapsed: boolean) => void;
    sidebarCollapseLabel?: string;
    sidebarExpandLabel?: string;
    sidebarFooter?: ReactNode;
    mobileSidebarFooter?: ReactNode;
    mobileOpen?: boolean;
    onMobileOpenChange?: (open: boolean) => void;
    drawerHeader?: ReactNode;
}): ReactElement;

export function NavItem(props: ComponentPropsWithoutRef<'a'> & {
    href: string;
    icon?: ReactNode;
    active?: boolean;
}): ReactElement;

export function NavGroup(props: ComponentPropsWithoutRef<'div'> & {
    label?: ReactNode;
}): ReactElement;

export function Checkbox(props: Omit<ComponentPropsWithoutRef<'input'>, 'children' | 'type'> & {
    label: ReactNode;
    description?: ReactNode;
    error?: ReactNode;
    variant?: 'plain' | 'card';
    indeterminate?: boolean;
}): ReactElement;

export interface DataGridSortState {
    key: string;
    direction: 'asc' | 'desc';
}

export interface DataGridTabItem {
    value: string;
    label: ReactNode;
    count?: number;
    tooltip?: string;
    dot?: 'neutral' | 'success' | 'info' | 'warning' | 'danger';
}

export interface DataGridFilterOption {
    value: string;
    label: string;
    count?: number;
}

export interface DataGridFilterGroup {
    key: string;
    label: string;
    multiple?: boolean;
    searchable?: boolean;
    searchPlaceholder?: string;
    options: DataGridFilterOption[];
}

export interface DataGridActiveFilterChip {
    key: string;
    groupKey?: string;
    groupLabel?: string;
    label: string;
    value?: string;
}

export interface DataGridColumnOption {
    id: string;
    label: string;
    hideable?: boolean;
}

export interface DataGridSortOption {
    key: string;
    label: string;
    ascLabel?: string;
    descLabel?: string;
}

export interface DataGridRowActionItem {
    key: string;
    label: string;
    icon?: ReactNode;
    onSelect?: () => void;
    href?: string;
    destructive?: boolean;
    disabled?: boolean;
    disabledReason?: string;
    separatorBefore?: boolean;
}

export function DataGrid(props: ComponentPropsWithoutRef<'div'> & {
    label: string;
    toolbar?: ReactNode;
    activeFilters?: ReactNode;
    selectionBar?: ReactNode;
    footer?: ReactNode;
    density?: 'compact' | 'default' | 'comfortable';
    stickyHeader?: boolean;
    tableClassName?: string;
}): ReactElement;

export function DataGridToolbar(props: ComponentPropsWithoutRef<'div'> & {
    left?: ReactNode;
    right?: ReactNode;
}): ReactElement;

export function DataGridTitle(props: Omit<ComponentPropsWithoutRef<'div'>, 'title'> & {
    title: ReactNode;
    count?: ReactNode;
    description?: ReactNode;
}): ReactElement;

export function DataGridTabs(props: Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> & {
    tabs: DataGridTabItem[];
    value: string;
    onChange?: (value: string) => void;
    ariaLabel?: string;
    tabMaxWidth?: number | string;
    maxVisibleTabs?: number;
    maxWidth?: number | string;
    labels?: {
        more?: (hiddenCount: number) => string;
        collapse?: string;
        scrollLeft?: string;
        scrollRight?: string;
    };
}): ReactElement;

export function DataGridActions(props: ComponentPropsWithoutRef<'div'>): ReactElement;
export function DataGridToolbarSeparator(props: { className?: string }): ReactElement;

export function DataGridIconButton(props: Omit<ComponentPropsWithoutRef<'button'>, 'children'> & {
    label: string;
    icon: ReactNode;
    badge?: number;
    dot?: boolean;
    active?: boolean;
}): ReactElement;

export function DataGridSearch(props: {
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    tooltip?: string;
    clearLabel?: string;
    debounceMs?: number;
    className?: string;
}): ReactElement;

export function DataGridFilter(props: {
    groups: DataGridFilterGroup[];
    value?: Record<string, string | string[]>;
    onChange?: (next: Record<string, string | string[]>) => void;
    onReset?: () => void;
    applyMode?: boolean;
    labels?: {
        tooltip?: string;
        title?: string;
        all?: string;
        reset?: string;
        apply?: string;
        searchPlaceholder?: string;
        emptySearch?: string;
    };
    className?: string;
}): ReactElement;

export function DataGridActiveFilters(props: {
    chips: DataGridActiveFilterChip[];
    onRemove?: (chip: DataGridActiveFilterChip) => void;
    onReset?: () => void;
    resetLabel?: string;
    className?: string;
}): ReactElement | null;

export function useDataGridColumnVisibility(
    storageKey: string | undefined,
    defaultColumnIds: string[],
): [string[], (next: string[]) => void, () => void];

export function DataGridColumnVisibility(props: {
    columns: DataGridColumnOption[];
    visibleColumns: string[];
    onChange?: (next: string[]) => void;
    defaultVisibleColumns?: string[];
    labels?: {
        tooltip?: string;
        title?: string;
        showAll?: string;
        reset?: string;
        searchPlaceholder?: string;
    };
    className?: string;
}): ReactElement;

export function DataGridSort(props: {
    options: DataGridSortOption[];
    value?: DataGridSortState | null;
    onChange?: (next: DataGridSortState | null) => void;
    labels?: {
        tooltip?: string;
        title?: string;
        reset?: string;
        asc?: string;
        desc?: string;
    };
    className?: string;
}): ReactElement;

export function DataGridSortHeader(props: Omit<ComponentPropsWithoutRef<'th'>, 'align'> & {
    sortKey: string;
    sort?: DataGridSortState | null;
    onSortChange?: (next: DataGridSortState | null) => void;
    icon?: ReactNode;
    align?: 'start' | 'center' | 'end' | 'number';
}): ReactElement;

export function DataGridRowActions(props: {
    items: DataGridRowActionItem[];
    label?: string;
    ariaLabel?: string;
    variant?: 'button' | 'icon';
    className?: string;
}): ReactElement | null;

export function DataGridSelectionBar(props: {
    selectedCount: number;
    label?: ReactNode;
    clearLabel?: string;
    onClear?: () => void;
    actions?: ReactNode;
    className?: string;
}): ReactElement | null;

export function DataGridEmptyRow(props: {
    colSpan: number;
    title: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
}): ReactElement;

export function DataGridErrorRow(props: {
    colSpan: number;
    title?: ReactNode;
    description?: ReactNode;
    retryLabel?: string;
    onRetry?: () => void;
}): ReactElement;

export function DataGridLoadingRows(props: {
    columns?: number;
    rows?: number;
}): ReactElement[];

export function DataGridPagination(props: {
    page: number;
    pageSize: number;
    totalItems: number;
    pageSizeOptions?: number[];
    onPageChange?: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
    showFirstLast?: boolean;
    labels?: {
        summary?: (info: { from: number; to: number; total: number; page: number; totalPages: number }) => string;
        rowsPerPage?: string;
        previous?: string;
        next?: string;
        first?: string;
        last?: string;
        navigation?: string;
    };
    className?: string;
}): ReactElement;

export function Switch(props: Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'children'> & {
    label: ReactNode;
    description?: ReactNode;
    placement?: 'start' | 'end';
}): ReactElement;

export function Separator(props: Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
    orientation?: 'horizontal' | 'vertical';
    decorative?: boolean;
    label?: ReactNode;
}): ReactElement;

export function Skeleton(props: Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
    variant?: 'line' | 'circle';
}): ReactElement;

export function EmptyState(props: Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'children'> & {
    title: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    action?: ReactNode;
    framed?: boolean;
    heading?: 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}): ReactElement;

export interface TabItem {
    value: string;
    label: ReactNode;
    count?: number;
    icon?: ReactNode;
    href?: string;
    disabled?: boolean;
}

export function Tabs(props: Omit<ComponentPropsWithoutRef<'div'>, 'onChange' | 'children'> & {
    tabs: TabItem[];
    value: string;
    onChange?: (value: string) => void;
    trailing?: ReactNode;
    ariaLabel?: string;
}): ReactElement;
