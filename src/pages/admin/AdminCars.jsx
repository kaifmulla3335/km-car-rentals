import { useState, useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { Plus, Search, Edit2, Trash2, ToggleLeft, ToggleRight, X, Check, Upload, ImageOff, ChevronDown, Images } from 'lucide-react'
import { cars as initialCars } from '../../data/cars'
import { formatINR } from '../../utils/formatters'
import clsx from 'clsx'

const STORAGE_KEY = 'km_admin_cars'

const EMPTY_FORM = {
  name:'', brand:'', model:'', category:'Hatchback', fuelType:'Petrol',
  transmission:'Manual', seats:5, pricePerDay:'', deposit:5000,
  mileage:'', yearOfManuf: new Date().getFullYear(),
  color:'', image:'', galleryImages:[], description:'',
  available:true, badge:'none', rating:4.5, reviews:0, features:'',
}

function ImgWithFallback({ src, alt, className }) {
  const [err, setErr] = useState(false)
  useEffect(() => setErr(false), [src])
  if (!src || err) return (
    <div className={clsx('bg-surface-100 flex items-center justify-center flex-shrink-0', className)}>
      <ImageOff size={14} className="text-surface-300" />
    </div>
  )
  return <img src={src} alt={alt} className={clsx('object-cover', className)} onError={() => setErr(true)} />
}

// Convert local file to base64
function fileToBase64(file) {
  return new Promise((res, rej) => {
    const r = new FileReader()
    r.onloadend = () => res(r.result)
    r.onerror   = rej
    r.readAsDataURL(file)
  })
}

export default function AdminCars() {
  const [carList, setCarList]     = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || initialCars } catch { return initialCars }
  })
  const [search, setSearch]       = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editCar, setEditCar]     = useState(null)
  const [form, setForm]           = useState(EMPTY_FORM)
  const [deleteId, setDeleteId]   = useState(null)
  const mainFileRef               = useRef()
  const galleryFileRef            = useRef()

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(carList)) }, [carList])

  const filtered = carList.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.brand.toLowerCase().includes(search.toLowerCase())
  )

  const sf = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const openAdd = () => { setEditCar(null); setForm(EMPTY_FORM); setShowModal(true) }
  const openEdit = (car) => {
    setEditCar(car)
    setForm({ ...EMPTY_FORM, ...car, features:(car.features||[]).join(', '), badge:car.badge||'none', galleryImages:car.galleryImages||[] })
    setShowModal(true)
  }

  // Main image upload
  const handleMainUpload = async (e) => {
    const file = e.target.files?.[0]; if (!file) return
    const b64 = await fileToBase64(file)
    sf('image', b64)
  }

  // Gallery images upload — multiple
  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []); if (!files.length) return
    const b64s = await Promise.all(files.map(fileToBase64))
    setForm(p => ({ ...p, galleryImages: [...(p.galleryImages||[]), ...b64s] }))
  }

  const removeGalleryImg = (idx) =>
    setForm(p => ({ ...p, galleryImages: p.galleryImages.filter((_, i) => i !== idx) }))

  const handleSave = () => {
    if (!form.name || !form.brand || !form.pricePerDay) {
      alert('Name, Brand aur Price zaroori hain!'); return
    }
    const gallery = form.galleryImages?.length ? form.galleryImages : (form.image ? [form.image] : [])
    const payload = {
      ...form,
      id:           editCar ? editCar.id : Date.now(),
      seats:        Number(form.seats)       || 5,
      pricePerDay:  Number(form.pricePerDay) || 0,
      deposit:      Number(form.deposit)     || 5000,
      mileage:      Number(form.mileage)     || 15,
      yearOfManuf:  Number(form.yearOfManuf) || 2023,
      rating:       Number(form.rating)      || 4.5,
      reviews:      Number(form.reviews)     || 0,
      features:     form.features.split(',').map(f=>f.trim()).filter(Boolean),
      badge:        form.badge === 'none' ? null : form.badge,
      galleryImages: gallery,
    }
    if (editCar) setCarList(p => p.map(c => c.id === editCar.id ? payload : c))
    else         setCarList(p => [...p, payload])
    setShowModal(false)
  }

  const toggleAvail   = (id) => setCarList(p => p.map(c => c.id===id ? {...c, available:!c.available} : c))
  const confirmDelete = (id) => { setCarList(p => p.filter(c => c.id!==id)); setDeleteId(null) }

  return (
    <>
      <Helmet><title>Cars — Admin</title></Helmet>

      {/* ── Page header ── */}
      <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
        <div>
          <h1 className="font-display text-xl sm:text-2xl text-surface-900">Cars Management</h1>
          <p className="text-xs sm:text-sm text-surface-400 mt-0.5">{carList.length} cars total</p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-1.5 px-3 py-2 bg-primary-500 hover:bg-primary-600 text-white text-xs sm:text-sm font-semibold rounded-xl transition-all shadow-sm active:scale-[0.97] flex-shrink-0 whitespace-nowrap">
          <Plus size={14} /> Add Car
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400" />
        <input className="input-base pl-10 text-sm py-2.5 w-full sm:max-w-sm"
          placeholder="Search by name or brand..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* ── Desktop table ── */}
      <div className="hidden md:block bg-white rounded-2xl border border-surface-200 overflow-hidden shadow-card">
        <table className="w-full text-sm">
          <thead className="bg-surface-50 border-b border-surface-200">
            <tr>
              {['Car','Category','Price/Day','Status','Rating','Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-surface-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100">
            {filtered.map(car => (
              <tr key={car.id} className="hover:bg-surface-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <ImgWithFallback src={car.image} alt={car.name} className="w-12 h-9 rounded-xl flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="font-medium text-surface-900 truncate">{car.name}</p>
                      <p className="text-xs text-surface-400">{car.brand}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="badge bg-surface-100 text-surface-600 text-xs">{car.category}</span>
                </td>
                <td className="px-4 py-3 font-semibold text-primary-600">{formatINR(car.pricePerDay)}</td>
                <td className="px-4 py-3">
                  <button onClick={() => toggleAvail(car.id)}
                    className={clsx('flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full transition-colors',
                      car.available ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-600 hover:bg-red-200')}>
                    {car.available ? <><ToggleRight size={13}/>Available</> : <><ToggleLeft size={13}/>Unavailable</>}
                  </button>
                </td>
                <td className="px-4 py-3 text-xs text-amber-500 font-medium">★ {car.rating}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(car)} className="p-1.5 rounded-lg hover:bg-primary-50 text-surface-400 hover:text-primary-600 transition-colors"><Edit2 size={14}/></button>
                    <button onClick={() => setDeleteId(car.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-surface-400 hover:text-red-500 transition-colors"><Trash2 size={14}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <div className="text-center py-12 text-surface-400 text-sm">No cars found</div>}
      </div>

      {/* ── Mobile cards ── */}
      <div className="md:hidden space-y-2.5">
        {filtered.map(car => (
          <div key={car.id} className="bg-white rounded-2xl border border-surface-200 p-3 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <ImgWithFallback src={car.image} alt={car.name} className="w-14 h-11 rounded-xl flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-surface-900 text-sm truncate">{car.name}</p>
                <p className="text-xs text-surface-400">{car.brand} · {car.category}</p>
              </div>
              <p className="font-bold text-primary-600 text-sm flex-shrink-0">{formatINR(car.pricePerDay)}</p>
            </div>
            <div className="flex items-center justify-between gap-2">
              <button onClick={() => toggleAvail(car.id)}
                className={clsx('flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-full transition-colors',
                  car.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600')}>
                {car.available ? <><ToggleRight size={12}/>Available</> : <><ToggleLeft size={12}/>Unavailable</>}
              </button>
              <div className="flex gap-1.5">
                <button onClick={() => openEdit(car)}
                  className="flex items-center gap-1 text-xs px-3 py-1.5 border border-surface-200 rounded-xl text-surface-600 hover:bg-surface-50">
                  <Edit2 size={12}/> Edit
                </button>
                <button onClick={() => setDeleteId(car.id)}
                  className="flex items-center gap-1 text-xs px-3 py-1.5 border border-red-200 rounded-xl text-red-500 hover:bg-red-50">
                  <Trash2 size={12}/> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-center py-12 text-surface-400 text-sm">No cars found</div>}
      </div>

      {/* ── Delete confirm ── */}
      {deleteId && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-5 w-full max-w-sm shadow-xl">
            <h3 className="font-display text-base text-surface-900 mb-2">Delete this car?</h3>
            <p className="text-sm text-surface-400 mb-4">Temporarily removed. Permanent after backend integration.</p>
            <div className="flex gap-2">
              <button onClick={() => setDeleteId(null)} className="btn-secondary flex-1 py-2.5 text-sm">Cancel</button>
              <button onClick={() => confirmDelete(deleteId)}
                className="flex-1 py-2.5 text-sm bg-red-500 text-white rounded-xl font-medium hover:bg-red-600">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Add / Edit Modal ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center p-3 sm:p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl my-4 shadow-xl">

            {/* Modal header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-surface-200 sticky top-0 bg-white rounded-t-2xl z-10">
              <h2 className="font-display text-base sm:text-lg text-surface-900">{editCar ? 'Edit Car' : 'Add New Car'}</h2>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-surface-100">
                <X size={17} className="text-surface-500" />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-4">

              {/* ── Image section ── */}
              <div className="bg-surface-50 rounded-xl border border-surface-200 p-4">
                <p className="text-xs font-semibold text-surface-600 uppercase tracking-wider mb-3">Car Images</p>

                {/* Main image */}
                <div className="mb-4">
                  <p className="text-xs font-medium text-surface-600 mb-2">Main Image (Cover)</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    {/* Preview */}
                    <div className="w-full sm:w-32 h-24 rounded-xl overflow-hidden bg-surface-200 border border-surface-200 flex-shrink-0">
                      {form.image ? (
                        <img src={form.image} alt="main" className="w-full h-full object-cover"
                          onError={() => sf('image','')} />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-1.5">
                          <ImageOff size={20} className="text-surface-300" />
                          <p className="text-[10px] text-surface-400">No image</p>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 space-y-2">
                      <input ref={mainFileRef} type="file" accept="image/*" className="hidden" onChange={handleMainUpload} />
                      <button type="button" onClick={() => mainFileRef.current?.click()}
                        className="w-full flex items-center justify-center gap-2 py-2.5 border border-dashed border-surface-300 hover:border-primary-400 rounded-xl text-sm text-surface-500 hover:text-primary-600 transition-colors">
                        <Upload size={14}/> Upload Photo
                      </button>
                      <div className="flex items-center gap-2">
                        <div className="h-px flex-1 bg-surface-200" />
                        <span className="text-[10px] text-surface-400">or paste URL</span>
                        <div className="h-px flex-1 bg-surface-200" />
                      </div>
                      <input type="url" className="input-base text-xs py-2"
                        placeholder="https://images.unsplash.com/..."
                        value={form.image?.startsWith('data:') ? '' : (form.image||'')}
                        onChange={e => sf('image', e.target.value)} />
                    </div>
                  </div>
                </div>

                {/* Gallery images */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-medium text-surface-600">Gallery Images (Multiple)</p>
                    <span className="text-[10px] text-surface-400">{form.galleryImages?.length || 0} images</span>
                  </div>

                  {/* Gallery preview thumbnails */}
                  {form.galleryImages?.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-2">
                      {form.galleryImages.map((img, i) => (
                        <div key={i} className="relative w-16 h-12 rounded-lg overflow-hidden group">
                          <img src={img} alt={`gallery-${i}`} className="w-full h-full object-cover" />
                          <button onClick={() => removeGalleryImg(i)}
                            className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <X size={12} className="text-white" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <input ref={galleryFileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleGalleryUpload} />
                  <button type="button" onClick={() => galleryFileRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 py-2.5 border border-dashed border-surface-300 hover:border-primary-400 rounded-xl text-sm text-surface-500 hover:text-primary-600 transition-colors">
                    <Images size={14}/> Add Gallery Photos
                  </button>
                  <p className="text-[10px] text-surface-400 mt-1.5">Select multiple photos at once. Tap thumbnail to remove.</p>
                </div>
              </div>

              {/* ── Basic info ── */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {k:'name',        l:'Car Name *',     t:'text',   ph:'e.g. Maruti Swift'},
                  {k:'brand',       l:'Brand *',        t:'text',   ph:'e.g. Maruti Suzuki'},
                  {k:'model',       l:'Model',          t:'text',   ph:'e.g. Swift ZXi+'},
                  {k:'pricePerDay', l:'Price/Day (₹) *',t:'number', ph:'e.g. 1500'},
                  {k:'deposit',     l:'Deposit (₹)',    t:'number', ph:'e.g. 5000'},
                  {k:'seats',       l:'Seats',          t:'number', ph:'5'},
                  {k:'mileage',     l:'Mileage (km/l)', t:'number', ph:'e.g. 18'},
                  {k:'yearOfManuf', l:'Year',           t:'number', ph:'2023'},
                  {k:'color',       l:'Color',          t:'text',   ph:'e.g. Pearl White'},
                ].map(({k,l,t,ph}) => (
                  <div key={k}>
                    <label className="label-base text-xs">{l}</label>
                    <input type={t} className="input-base text-sm py-2.5" placeholder={ph}
                      value={form[k]} onChange={e => sf(k, e.target.value)} />
                  </div>
                ))}

                {/* Selects */}
                {[
                  {k:'category',     l:'Category',     opts:['Hatchback','Sedan','SUV','MPV','Luxury','Electric']},
                  {k:'fuelType',     l:'Fuel Type',    opts:['Petrol','Diesel','Electric','CNG']},
                  {k:'transmission', l:'Transmission', opts:['Manual','Automatic']},
                  {k:'badge',        l:'Badge',        opts:['none','popular','new','luxury']},
                ].map(({k,l,opts}) => (
                  <div key={k}>
                    <label className="label-base text-xs">{l}</label>
                    <div className="relative">
                      <select className="input-base text-sm py-2.5 appearance-none pr-8 cursor-pointer"
                        value={form[k]||'none'} onChange={e => sf(k, e.target.value)}>
                        {opts.map(o => <option key={o} value={o}>{o==='none'?'No badge':o}</option>)}
                      </select>
                      <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none"/>
                    </div>
                  </div>
                ))}

                {/* Description + Features full width */}
                <div className="sm:col-span-2">
                  <label className="label-base text-xs">Description</label>
                  <textarea className="input-base text-sm resize-none" rows={2}
                    placeholder="Short car description..." value={form.description}
                    onChange={e => sf('description', e.target.value)} />
                </div>
                <div className="sm:col-span-2">
                  <label className="label-base text-xs">Features (comma separated)</label>
                  <input className="input-base text-sm py-2.5" placeholder="AC, Sunroof, ABS, CarPlay"
                    value={form.features} onChange={e => sf('features', e.target.value)} />
                </div>

                {/* Available toggle */}
                <div className="sm:col-span-2 flex items-center gap-3 p-3 bg-surface-50 rounded-xl">
                  <input type="checkbox" id="avail" checked={form.available}
                    onChange={e => sf('available', e.target.checked)}
                    className="w-4 h-4 accent-primary-500 cursor-pointer" />
                  <label htmlFor="avail" className="text-sm text-surface-700 cursor-pointer font-medium">
                    Available for booking
                  </label>
                </div>


              </div>
            </div>

            {/* Modal footer */}
            <div className="flex gap-2 px-4 sm:px-6 pb-5">
              <button onClick={() => setShowModal(false)}
                className="flex-1 py-2.5 text-sm font-medium border border-surface-200 rounded-xl text-surface-600 hover:bg-surface-50 transition-colors whitespace-nowrap">
                Cancel
              </button>
              <button onClick={handleSave}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition-all active:scale-[0.98] whitespace-nowrap">
                <Check size={14}/> {editCar ? 'Save Changes' : 'Add Car'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}