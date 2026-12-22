import { beforeEach, describe, expect, it } from 'vitest'

import { group } from '@/components/pane-shell/tree/model'
import { $dismissedPanes, $layoutTree, isPaneVisible } from '@/components/pane-shell/tree/store'

import { $previewTabs, closeRightRail, openBrowserTab, toggleBrowserTab } from './preview'

beforeEach(() => {
  closeRightRail()
  $dismissedPanes.set(new Set())
  $layoutTree.set(null)
})

describe('toggleBrowserTab', () => {
  // Close must not cost the page: the TAB survives so the next toggle re-fronts
  // what was showing instead of landing on about:blank.
  it('dismisses the visible browser pane but keeps its tab', () => {
    openBrowserTab()

    const paneId = `preview-tile:${$previewTabs.get()[0]?.id}`

    // The shape watchPreviewTiles maintains: the mirrored pane in the tree,
    // fronted in its zone.
    $layoutTree.set(group([paneId, 'workspace'], { active: paneId, id: 'g-main' }))
    expect(isPaneVisible(paneId)).toBe(true)

    toggleBrowserTab()

    expect($previewTabs.get()).toHaveLength(1)
    expect(isPaneVisible(paneId)).toBe(false)
  })
})
