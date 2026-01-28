import React, { useCallback,useState } from 'react';
import { List as VirtualList } from 'react-window';

import './GifGalleryStyle.css';
import { useGifs } from '../model/useGifs';
import GifRow from './GifRow';
import GifDetailsModal from '../../gifDetails/ui/GifDetailsModal';

const LIST_HEIGHT = 600;
const ROW_HEIGHT = 220;

export default function GifGallery() {
    const { items, loading, error, next,prev } = useGifs({ limit: 20 });

    const [selectedGifid, setSelectedGifid] = useState<number | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    const openModal = useCallback((id:number) => {
        setSelectedGifid(id);
        setModalOpen(true);
    },[]);
    const closeModal = useCallback( () => {
        setModalOpen(false);
    },[]);

    const onRowsRendered = useCallback((
            _visibleRows: { startIndex: number; stopIndex: number },
            allRows: { startIndex: number; stopIndex: number },
        ) =>
        {
            if (loading) return;
            if (allRows.stopIndex >= items.length - 5) next();
        },
        [loading, items.length, next],
    );

    return (
        <div className="GifGallery">
            {error && <div style={{ color: 'crimson' }}>{error}</div>}

            <VirtualList
                rowCount={items.length}
                rowHeight={ROW_HEIGHT}
                rowComponent={GifRow}
                rowProps={{ data: items, onClick: openModal }}
                style={{ height: LIST_HEIGHT, width: '100%' }}
                overscanCount={5}
                onRowsRendered={onRowsRendered}
            />

            {selectedGifid && (
                <GifDetailsModal
                    id={ selectedGifid }
                    isModalOpen={modalOpen}
                    isModalClose={closeModal}
                />
            )}
        </div>
    );
}