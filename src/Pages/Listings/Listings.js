import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../api/client';
import ProductCard from '../../Components/ProductCard';

const PAGE_SIZE = 24;
const heading = 'mb-2.5 text-[17px] font-semibold';

// All listings. The address holds every filter, so a search or filtered view can be shared or reloaded.
const Listings = () => {
    const [params, setParams] = useSearchParams();
    const [filtersOpen, setFiltersOpen] = useState(false);

    const category = params.get('category') || '';
    const search = params.get('search') || '';
    const sort = params.get('sort') || 'new';
    const minPrice = params.get('min') || '';
    const maxPrice = params.get('max') || '';
    const verified = params.get('verified') === 'true';
    const location = params.get('location') || '';
    const page = Number(params.get('page')) || 1;

    // Changing a filter always goes back to the first page.
    const update = (changes) => {
        const next = new URLSearchParams(params);
        Object.entries({ ...changes, page: '' }).forEach(([key, value]) => {
            if (value === '' || value === false || value === undefined) next.delete(key);
            else next.set(key, value);
        });
        setParams(next);
    };

    const { data: categories = [] } = useQuery({
        queryKey: ['categories'],
        queryFn: () => api('/categories').then((res) => res.data),
        staleTime: 5 * 60 * 1000,
    });
    const { data: places = [] } = useQuery({
        queryKey: ['locations'],
        queryFn: () => api('/products/locations').then((res) => res.data),
        staleTime: 60 * 1000,
    });
    const { data, isLoading, error } = useQuery({
        queryKey: ['listings', { category, search, sort, minPrice, maxPrice, verified, location, page }],
        queryFn: () => api('/products', {
            params: {
                category, search, sort, location, page, size: PAGE_SIZE,
                minPrice, maxPrice, verified: verified || undefined,
            },
        }),
        keepPreviousData: true,
    });

    const items = data?.data || [];
    const count = data?.count || 0;
    const pages = Math.ceil(count / PAGE_SIZE);
    const title = search ? `Results for “${search}”` : category || 'All listings';
    const field = 'h-12 w-full rounded-lg border border-edge bg-white px-3 text-ink';

    return (
        <main className="page pb-20 pt-8">
            <nav aria-label="Breadcrumb" className="text-[15px] text-muted">
                <Link to="/" className="inline-block py-2.5 underline-offset-4">Home</Link> <span>/</span> {category || 'All listings'}
            </nav>

            <div className="mb-7 mt-2 flex flex-wrap items-end gap-x-6 gap-y-4">
                <div className="mr-auto">
                    <h1 className="text-[34px] leading-[1.15]">{title}</h1>
                    <span role="status" className="text-muted">
                        {isLoading ? 'Loading…' : count === 1 ? '1 listing' : `${count} listings`}
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <label htmlFor="sort">Sort by</label>
                    <select id="sort" value={sort} onChange={(event) => update({ sort: event.target.value === 'new' ? '' : event.target.value })} className="h-12 rounded-lg border border-edge bg-white px-3">
                        <option value="new">Newest first</option>
                        <option value="low">Price, low to high</option>
                        <option value="high">Price, high to low</option>
                    </select>
                </div>
            </div>

            <div className="flex flex-wrap items-start gap-x-12 gap-y-9">
                <button
                    type="button"
                    aria-expanded={filtersOpen}
                    onClick={() => setFiltersOpen(!filtersOpen)}
                    className="hidden min-h-[44px] w-full cursor-pointer whitespace-nowrap rounded-lg border border-edge bg-transparent px-[18px] py-2 text-[15px] font-semibold text-ink max-[880px]:block"
                >
                    {filtersOpen ? 'Hide filters' : 'Show filters'}
                </button>

                <aside aria-label="Filters" className={`flex-[1_1_230px] flex-col gap-7 text-base ${filtersOpen ? 'flex' : 'flex max-[880px]:hidden'}`}>
                    <div>
                        <h2 className={heading}>Category</h2>
                        {['', ...categories.map((item) => item.name)].map((name) => (
                            <button
                                key={name || 'all'}
                                type="button"
                                aria-pressed={category === name}
                                onClick={() => update({ category: name })}
                                className={`block min-h-[36px] w-full cursor-pointer border-0 bg-transparent py-[5px] text-left ${category === name ? 'font-semibold text-brand' : 'font-normal text-ink'}`}
                                style={{ font: 'inherit', fontWeight: category === name ? 600 : 400 }}
                            >
                                {name || 'All categories'}
                            </button>
                        ))}
                    </div>

                    <div>
                        <h2 className={heading}>Price ($)</h2>
                        <div className="flex items-center gap-2.5">
                            <input aria-label="Lowest price" type="number" min="0" placeholder="Min" defaultValue={minPrice} key={`min-${minPrice}`} onBlur={(event) => update({ min: event.target.value })} className={field} />
                            <span>to</span>
                            <input aria-label="Highest price" type="number" min="0" placeholder="Max" defaultValue={maxPrice} key={`max-${maxPrice}`} onBlur={(event) => update({ max: event.target.value })} className={field} />
                        </div>
                    </div>

                    <div>
                        <h2 className={heading}>Seller</h2>
                        <label htmlFor="verified" className="flex min-h-[36px] cursor-pointer items-center gap-2.5">
                            <input id="verified" type="checkbox" checked={verified} onChange={(event) => update({ verified: event.target.checked })} className="m-0 h-[18px] w-[18px] flex-none accent-brand" />
                            Verified sellers only
                        </label>
                    </div>

                    <div>
                        <h2 className={heading}><label htmlFor="place">Location</label></h2>
                        <select id="place" value={location} onChange={(event) => update({ location: event.target.value })} className={field}>
                            <option value="">Anywhere</option>
                            {places.map((place) => <option key={place} value={place}>{place}</option>)}
                        </select>
                    </div>

                    <button type="button" onClick={() => setParams(new URLSearchParams())} className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg border border-edge bg-transparent px-[18px] py-2 text-[15px] font-semibold text-ink">
                        Clear filters
                    </button>
                </aside>

                <div className="min-w-0 flex-[999_1_560px]">
                    {error && <p className="m-0 text-xl text-[#B3261E]">{error.message}</p>}
                    {!error && !isLoading && items.length === 0 && (
                        <p className="m-0 text-xl">No listings match these filters. Widen the price range or choose another category.</p>
                    )}
                    <div className="pg" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
                        {items.map((product) => <ProductCard key={product._id} product={product} />)}
                    </div>

                    {pages > 1 && (
                        <nav aria-label="Pages" className="mt-12 flex items-center justify-center gap-4">
                            <button type="button" disabled={page <= 1} onClick={() => { const next = new URLSearchParams(params); next.set('page', page - 1); setParams(next); }} className="btn btn-outline btn-sm">Previous</button>
                            <span className="text-muted">Page {page} of {pages}</span>
                            <button type="button" disabled={page >= pages} onClick={() => { const next = new URLSearchParams(params); next.set('page', page + 1); setParams(next); }} className="btn btn-outline btn-sm">Next</button>
                        </nav>
                    )}
                </div>
            </div>
        </main>
    );
};

export default Listings;
