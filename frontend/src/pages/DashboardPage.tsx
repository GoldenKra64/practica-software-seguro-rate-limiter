import { useState, useEffect, useCallback, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { clienteApi, productoApi, type Cliente, type ClientePayload, type Producto, type ProductoPayload } from '../services/api';
import './DashboardPage.css';

type Tab = 'clientes' | 'productos';

export default function DashboardPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('clientes');
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [clienteForm, setClienteForm] = useState<ClientePayload>({ nombre: '', apellido: '', telefono: '', direccion: '', email: '' });
  const [editingClienteId, setEditingClienteId] = useState<number | null>(null);
  const [clienteLoading, setClienteLoading] = useState(false);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [productoForm, setProductoForm] = useState<ProductoPayload>({ nombre: '', descripcion: '', precio: 0, stock: 0 });
  const [editingProductoId, setEditingProductoId] = useState<number | null>(null);
  const [productoLoading, setProductoLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showMsg = (type: 'success' | 'error', text: string) => { setMessage({ type, text }); setTimeout(() => setMessage(null), 3500); };

  const fetchClientes = useCallback(async () => { setClienteLoading(true); try { const r = await clienteApi.getAll(); if (r.success) setClientes(r.data ?? []); } catch { showMsg('error', 'Error cargando clientes'); } finally { setClienteLoading(false); } }, []);
  const fetchProductos = useCallback(async () => { setProductoLoading(true); try { const r = await productoApi.getAll(); if (r.success) setProductos(r.data ?? []); } catch { showMsg('error', 'Error cargando productos'); } finally { setProductoLoading(false); } }, []);

  useEffect(() => { fetchClientes(); fetchProductos(); }, [fetchClientes, fetchProductos]);

  const handleClienteSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const r = editingClienteId ? await clienteApi.update(editingClienteId, clienteForm) : await clienteApi.create(clienteForm);
      showMsg(r.success ? 'success' : 'error', r.message);
      if (r.success) { setEditingClienteId(null); setClienteForm({ nombre: '', apellido: '', telefono: '', direccion: '', email: '' }); fetchClientes(); }
    } catch { showMsg('error', 'Error al guardar cliente'); }
  };
  const handleEditCliente = (c: Cliente) => { setEditingClienteId(c.id); setClienteForm({ nombre: c.nombre, apellido: c.apellido, telefono: c.telefono ?? '', direccion: c.direccion ?? '', email: c.email ?? '' }); };
  const handleDeleteCliente = async (id: number) => { if (!confirm('¿Eliminar este cliente?')) return; try { const r = await clienteApi.delete(id); showMsg(r.success ? 'success' : 'error', r.message); if (r.success) fetchClientes(); } catch { showMsg('error', 'Error eliminando cliente'); } };
  const cancelEditCliente = () => { setEditingClienteId(null); setClienteForm({ nombre: '', apellido: '', telefono: '', direccion: '', email: '' }); };

  const handleProductoSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const r = editingProductoId ? await productoApi.update(editingProductoId, productoForm) : await productoApi.create(productoForm);
      showMsg(r.success ? 'success' : 'error', r.message);
      if (r.success) { setEditingProductoId(null); setProductoForm({ nombre: '', descripcion: '', precio: 0, stock: 0 }); fetchProductos(); }
    } catch { showMsg('error', 'Error al guardar producto'); }
  };
  const handleEditProducto = (p: Producto) => { setEditingProductoId(p.id); setProductoForm({ nombre: p.nombre, descripcion: p.descripcion ?? '', precio: p.precio, stock: p.stock }); };
  const handleDeleteProducto = async (id: number) => { if (!confirm('¿Eliminar este producto?')) return; try { const r = await productoApi.delete(id); showMsg(r.success ? 'success' : 'error', r.message); if (r.success) fetchProductos(); } catch { showMsg('error', 'Error eliminando producto'); } };
  const cancelEditProducto = () => { setEditingProductoId(null); setProductoForm({ nombre: '', descripcion: '', precio: 0, stock: 0 }); };

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="dashboard">
      <header className="dash-header">
        <div className="dash-header__left">
          <div className="dash-header__logo">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
          </div>
          <span className="dash-header__title">Software Seguro</span>
        </div>
        <button type="button" className="dash-header__logout" onClick={handleLogout}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          Cerrar Sesión
        </button>
      </header>

      {message && (
        <div className={`dash-toast dash-toast--${message.type}`}>
          {message.type === 'success'
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
          }
          {message.text}
        </div>
      )}

      <div className="dash-content">
        <nav className="dash-nav">
          <button type="button" className={`dash-nav__btn ${activeTab === 'clientes' ? 'dash-nav__btn--active' : ''}`} onClick={() => setActiveTab('clientes')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
            Clientes <span className="dash-nav__badge">{clientes.length}</span>
          </button>
          <button type="button" className={`dash-nav__btn ${activeTab === 'productos' ? 'dash-nav__btn--active' : ''}`} onClick={() => setActiveTab('productos')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
            Productos <span className="dash-nav__badge">{productos.length}</span>
          </button>
        </nav>

        {activeTab === 'clientes' && (
          <div className="dash-panel fade-in">
            <div className="dash-panel__grid">
              <div className="dash-card">
                <h2 className="dash-card__title">{editingClienteId ? 'Editar Cliente' : 'Nuevo Cliente'}</h2>
                <form className="dash-form" onSubmit={handleClienteSubmit}>
                  <div className="dash-form__row">
                    <div className="form-group"><label htmlFor="c-nombre" className="form-label">Nombre *</label><input id="c-nombre" type="text" className="form-input" value={clienteForm.nombre} onChange={e => setClienteForm({...clienteForm, nombre: e.target.value})} required/></div>
                    <div className="form-group"><label htmlFor="c-apellido" className="form-label">Apellido *</label><input id="c-apellido" type="text" className="form-input" value={clienteForm.apellido} onChange={e => setClienteForm({...clienteForm, apellido: e.target.value})} required/></div>
                  </div>
                  <div className="form-group"><label htmlFor="c-email" className="form-label">Email</label><input id="c-email" type="email" className="form-input" value={clienteForm.email ?? ''} onChange={e => setClienteForm({...clienteForm, email: e.target.value})}/></div>
                  <div className="dash-form__row">
                    <div className="form-group"><label htmlFor="c-tel" className="form-label">Teléfono</label><input id="c-tel" type="text" className="form-input" value={clienteForm.telefono ?? ''} onChange={e => setClienteForm({...clienteForm, telefono: e.target.value})}/></div>
                    <div className="form-group"><label htmlFor="c-dir" className="form-label">Dirección</label><input id="c-dir" type="text" className="form-input" value={clienteForm.direccion ?? ''} onChange={e => setClienteForm({...clienteForm, direccion: e.target.value})}/></div>
                  </div>
                  <div className="dash-form__actions">
                    <button type="submit" className="btn btn--primary">{editingClienteId ? 'Actualizar' : 'Crear Cliente'}</button>
                    {editingClienteId && <button type="button" className="btn btn--ghost" onClick={cancelEditCliente}>Cancelar</button>}
                  </div>
                </form>
              </div>
              <div className="dash-card">
                <h2 className="dash-card__title">Lista de Clientes</h2>
                {clienteLoading ? <div className="dash-loading"><span className="auth-spinner"/> Cargando...</div>
                : clientes.length === 0 ? <div className="dash-empty"><p>No hay clientes registrados</p></div>
                : <div className="dash-table-wrapper"><table className="dash-table"><thead><tr><th>Nombre</th><th>Email</th><th>Teléfono</th><th>Acciones</th></tr></thead><tbody>
                  {clientes.map(c => <tr key={c.id}><td><span className="dash-table__name">{c.nombre} {c.apellido}</span></td><td>{c.email || '—'}</td><td>{c.telefono || '—'}</td><td><div className="dash-table__actions">
                    <button type="button" className="btn-icon btn-icon--edit" onClick={() => handleEditCliente(c)} title="Editar"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
                    <button type="button" className="btn-icon btn-icon--delete" onClick={() => handleDeleteCliente(c.id)} title="Eliminar"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
                  </div></td></tr>)}
                </tbody></table></div>}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'productos' && (
          <div className="dash-panel fade-in">
            <div className="dash-panel__grid">
              <div className="dash-card">
                <h2 className="dash-card__title">{editingProductoId ? 'Editar Producto' : 'Nuevo Producto'}</h2>
                <form className="dash-form" onSubmit={handleProductoSubmit}>
                  <div className="form-group"><label htmlFor="p-nombre" className="form-label">Nombre *</label><input id="p-nombre" type="text" className="form-input" value={productoForm.nombre} onChange={e => setProductoForm({...productoForm, nombre: e.target.value})} required/></div>
                  <div className="form-group"><label htmlFor="p-desc" className="form-label">Descripción</label><textarea id="p-desc" className="form-input form-textarea" value={productoForm.descripcion ?? ''} onChange={e => setProductoForm({...productoForm, descripcion: e.target.value})} rows={3}/></div>
                  <div className="dash-form__row">
                    <div className="form-group"><label htmlFor="p-precio" className="form-label">Precio *</label><input id="p-precio" type="number" className="form-input" step="0.01" min="0" value={productoForm.precio} onChange={e => setProductoForm({...productoForm, precio: parseFloat(e.target.value) || 0})} required/></div>
                    <div className="form-group"><label htmlFor="p-stock" className="form-label">Stock *</label><input id="p-stock" type="number" className="form-input" min="0" value={productoForm.stock} onChange={e => setProductoForm({...productoForm, stock: parseInt(e.target.value) || 0})} required/></div>
                  </div>
                  <div className="dash-form__actions">
                    <button type="submit" className="btn btn--primary">{editingProductoId ? 'Actualizar' : 'Crear Producto'}</button>
                    {editingProductoId && <button type="button" className="btn btn--ghost" onClick={cancelEditProducto}>Cancelar</button>}
                  </div>
                </form>
              </div>
              <div className="dash-card">
                <h2 className="dash-card__title">Lista de Productos</h2>
                {productoLoading ? <div className="dash-loading"><span className="auth-spinner"/> Cargando...</div>
                : productos.length === 0 ? <div className="dash-empty"><p>No hay productos registrados</p></div>
                : <div className="dash-table-wrapper"><table className="dash-table"><thead><tr><th>Nombre</th><th>Precio</th><th>Stock</th><th>Acciones</th></tr></thead><tbody>
                  {productos.map(p => <tr key={p.id}><td><div><span className="dash-table__name">{p.nombre}</span>{p.descripcion && <span className="dash-table__sub">{p.descripcion}</span>}</div></td><td><span className="dash-table__price">${p.precio.toFixed(2)}</span></td><td><span className={`dash-table__stock ${p.stock <= 5 ? 'dash-table__stock--low' : ''}`}>{p.stock}</span></td><td><div className="dash-table__actions">
                    <button type="button" className="btn-icon btn-icon--edit" onClick={() => handleEditProducto(p)} title="Editar"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
                    <button type="button" className="btn-icon btn-icon--delete" onClick={() => handleDeleteProducto(p.id)} title="Eliminar"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></button>
                  </div></td></tr>)}
                </tbody></table></div>}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
