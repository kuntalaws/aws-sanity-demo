import type {PAGE_QUERYResult} from '../../sanity/sanity.types'

/**
 * Block shapes derived from the generated query types. Rename a field in
 * `queries.ts` and every component reading it fails to compile.
 */

type PageResult = NonNullable<PAGE_QUERYResult>

export type PageBuilderBlock = NonNullable<PageResult['pageBuilder']>[number]

export type SharedSectionNode = Extract<PageBuilderBlock, {_type: 'sharedSection'}>

export type SectionDocument = NonNullable<SharedSectionNode['section']>

export type ContentBlockNode = Exclude<PageBuilderBlock, SharedSectionNode>

export type SectionBlockNode = NonNullable<SectionDocument['blocks']>[number]

export type BlockNode<T extends string> = Extract<ContentBlockNode | SectionBlockNode, {_type: T}>
