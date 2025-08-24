 import React, { useState } from 'react'
import { IoArrowBack } from 'react-icons/io5'
import Forminput from '~/utils/Forminput';
import { useQuery } from '@tanstack/react-query';
import { Apis, fetchUrl, postUrl } from '~/services/Apis';
import { MenuItem } from '@mui/material';
import Formbutton from '~/utils/Formbutton';
import { PiPlus } from 'react-icons/pi';
import HandleImageUploadComponent from '~/utils/HandleImageUploadComponent';
import { CatchError, scrollToTop, Swals } from '~/utils/functions';
import { Link, useNavigate } from 'react-router';

const BoolOptions = ["true", "false"]

function AddProductPage() {
    const router = useNavigate()
    const [screen, setScreen] = useState(1)
    const [forms, setForms] = useState({
        media: [{ file: null, isError: '' }],
        name: "",
        price: "",
        description: "",
        weight: "",
        length: "",
        height: "",
        width: "",
        quantity_in_stock: 0,
        brand: "",
        category: "",
        thickness: "",
        material_code: "",
        part_number: "",
        material: "",
        position: "",
        warranty: "",
        noise_reduction: "",
        dust_reduction: ""
    })

    const [errors, setErrors] = useState({ tag: '', content: '' })
    const [loading, setLoading] = useState(false)
    const [img1, setImg1] = useState({ file: '', img: '' })
    const [img2, setImg2] = useState({ file: '', img: '' })
    const [img3, setImg3] = useState({ file: '', img: '' })
    const [img4, setImg4] = useState({ file: '', img: '' })

    function handleForms(e: { target: { name: string; value: any } }) {
        setForms({ ...forms, [e.target.name]: e.target.value })
    }

    function HandleFirstValidation(e: { preventDefault: () => void }) {
        e.preventDefault()
        scrollToTop()
        if (!forms.category) return setErrors({ tag: 'category', content: 'Product category is required' })
        if (!forms.name) return setErrors({ tag: 'name', content: 'Product name is required' })
        if (!forms.description) return setErrors({ tag: 'description', content: 'Product description is required' })
        if (!forms.brand) return setErrors({ tag: 'brand', content: 'Product brand is required' })
        if (!forms.price) return setErrors({ tag: 'price', content: 'Product Price tag is required' })
        if (!forms.weight) return setErrors({ tag: 'weight', content: 'Product weight is required' })
        if (!forms.length) return setErrors({ tag: 'length', content: 'Product length is required' })
        if (!forms.height) return setErrors({ tag: 'height', content: 'Product height is required' })
        if (!forms.width) return setErrors({ tag: 'width', content: 'Product width is required' })
        if (!forms.quantity_in_stock) return setErrors({ tag: 'quantity_in_stock', content: 'Product quantity in stock is required' })
        if (!forms.thickness) return setErrors({ tag: 'thickness', content: 'Product thickness is required' })
        if (!forms.material_code) return setErrors({ tag: 'material_code', content: 'Material code is required' })
        if (!forms.part_number) return setErrors({ tag: 'part_number', content: 'Part number is required' })
        if (!forms.material) return setErrors({ tag: 'material', content: 'Material specification is required' })
        if (!forms.position) return setErrors({ tag: 'position', content: 'Position is required' })
        if (!forms.warranty) return setErrors({ tag: 'warranty', content: 'Product warranty is required' })
        if (!forms.noise_reduction) return setErrors({ tag: 'noise_reduction', content: 'Noise reduction is required' })
        if (!forms.dust_reduction) return setErrors({ tag: 'dust_reduction', content: 'Dust reduction is required' })
        setErrors({ tag: '', content: '' })
        return setScreen(prev => prev + 1)
    }

    async function AddProductInventory() {
        if (!img1.file) return setErrors({ tag: 'img1', content: 'Image is currently required' })
        if (!img2.file) return setErrors({ tag: 'img2', content: 'Image is currently required' })
        if (!img3.file) return setErrors({ tag: 'img3', content: 'Image is currently required' })
        if (!img4.file) return setErrors({ tag: 'img4', content: 'Image is currently required' })
        setErrors({ tag: '', content: '' })

        const getKeyFeatures = {
            material: forms.material,
            position: forms.position,
            warranty: forms.warranty,
            noise_reduction: forms.noise_reduction,
            dust_reduction: forms.dust_reduction
        }

        const getSpecs = {
            thickness: forms.thickness,
            width: forms.width,
            length: forms.length,
            material_code: forms.material_code,
            "oem part_number": forms.part_number
        }

        const formData = new FormData()
        formData.append('name', forms.name)
        formData.append('category', forms.category)
        formData.append('description', forms.description)
        formData.append('brand', forms.brand)
        formData.append('price', forms.price)
        formData.append('weight', forms.weight)
        formData.append('length', forms.length)
        formData.append('height', forms.height)
        formData.append('width', forms.width)
        formData.append('quantity_in_stock', forms.quantity_in_stock.toString()) 
        formData.append('key_features', JSON.stringify(getKeyFeatures))
        formData.append('specifications', JSON.stringify(getSpecs))

        const mediaFiles = [img1.file, img2.file, img3.file, img4.file]
        mediaFiles.forEach(file => formData.append('media', file))

        setLoading(true)
        try {
            await postUrl(Apis.vendor.inventory, formData, 'FILE') 
            Swals('Request Successful', 'Inventory successfully added', 'success')
            return router('/auth_vendor/inventory')
        } catch (error) {
            Swals('Request failed', `${CatchError(error)}`, 'error')
        } finally {
            setLoading(false)
        }
    }

    const { data } = useQuery({
        queryKey: ['all-inventories-categories'],
        queryFn: async () => await fetchUrl(Apis.vendor.all_inventory_categories)
    })

    return (
        <div className='w-11/12 lg:w-10/12 mx-auto my-10'>
            {screen === 1 && (
                <div>
                    <Link to="/auth_vendor/inventory" className='text-3xl'>
                        <IoArrowBack />
                    </Link>
                    <div className='flex flex-col gap-4 mt-10'>
                        <div className='text-4xl font-bold'>Add product</div>
                        <div className='text-zinc-500 text-lg'>Enter product details</div>
                    </div>
                    <div className='grid grid-cols-1 lg:grid-cols-3'>
                        <form onSubmit={HandleFirstValidation} className='lg:col-span-2 mt-10'>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <Forminput name="category" isError={errors.tag === 'category' ? errors.content : ''} value={forms.category} onChange={handleForms} content="Select category" formtype='select'>
                                    {data?.map((ele: any, index: number) => (
                                        <MenuItem key={index} value={ele.id}>{ele.name}</MenuItem>
                                    ))}
                                </Forminput>
                                <Forminput name="name" value={forms.name} onChange={handleForms} isError={errors.tag === 'name' ? errors.content : ''} content="Product name" placeholder="Enter product name" />
                            </div>
                            <div className='mt-2'>
                                <Forminput name="description" value={forms.description} onChange={handleForms} isError={errors.tag === 'description' ? errors.content : ''} content="Product Description" placeholder="Enter product description" formtype='textarea' />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <Forminput name="brand" value={forms.brand} onChange={handleForms} isError={errors.tag === 'brand' ? errors.content : ''} content="Product brand" placeholder="Enter product brand" />
                                <Forminput name="price" value={forms.price} onChange={handleForms} isError={errors.tag === 'price' ? errors.content : ''} content="Product price" placeholder="Enter product price" formtype="number" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <Forminput name="weight" value={forms.weight} onChange={handleForms} isError={errors.tag === 'weight' ? errors.content : ''} content="Product weight" formtype="number" placeholder="Enter product weight" />
                                <Forminput name="quantity_in_stock" value={forms.quantity_in_stock} onChange={handleForms} isError={errors.tag === 'quantity_in_stock' ? errors.content : ''} content="Quantity in stock" formtype="number" />
                            </div>
                            <div className="font-bold mt-4 mb-3">Key Features</div>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                <Forminput name="material" value={forms.material} onChange={handleForms} isError={errors.tag === 'material' ? errors.content : ''} content="material" />
                                <Forminput name="position" value={forms.position} onChange={handleForms} isError={errors.tag === 'position' ? errors.content : ''} content="position" />
                                <Forminput name="warranty" value={forms.warranty} onChange={handleForms} isError={errors.tag === 'warranty' ? errors.content : ''} content="warranty" />
                                <Forminput name="noise_reduction" value={forms.noise_reduction} onChange={handleForms} isError={errors.tag === 'noise_reduction' ? errors.content : ''} content="Noise Deduction" formtype='select'>
                                    {BoolOptions.map((item, index) => (
                                        <MenuItem key={index} value={item}>{item}</MenuItem>
                                    ))}
                                </Forminput>
                                <Forminput name="dust_reduction" value={forms.dust_reduction} onChange={handleForms} isError={errors.tag === 'dust_reduction' ? errors.content : ''} content="Dust Deduction" formtype='select'>
                                    {BoolOptions.map((item, index) => (
                                        <MenuItem key={index} value={item}>{item}</MenuItem>
                                    ))}
                                </Forminput>
                            </div>
                            <div className="font-bold mt-4 mb-3">Specifications</div>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                <Forminput name="thickness" value={forms.thickness} onChange={handleForms} isError={errors.tag === 'thickness' ? errors.content : ''} content="Thickness" />
                                <Forminput name="width" value={forms.width} onChange={handleForms} isError={errors.tag === 'width' ? errors.content : ''} content="width" />
                                <Forminput name="length" value={forms.length} onChange={handleForms} isError={errors.tag === 'length' ? errors.content : ''} content="length" />
                                <Forminput name="height" value={forms.height} onChange={handleForms} isError={errors.tag === 'height' ? errors.content : ''} content="Product height" formtype="number" />
                                <Forminput name="material_code" value={forms.material_code} onChange={handleForms} isError={errors.tag === 'material_code' ? errors.content : ''} content="material code" />
                                <Forminput name="part_number" value={forms.part_number} onChange={handleForms} isError={errors.tag === 'part_number' ? errors.content : ''} content="part number" />
                            </div>
                            <div className='grid grid-cols-1 lg:grid-cols-2'>
                                <Formbutton title="Proceed" />
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {screen === 2 && (
                <div>
                    <div className='text-3xl cursor-pointer' onClick={() => setScreen(1)}>
                        <IoArrowBack />
                    </div>
                    <div className='flex flex-col gap-4 mt-10'>
                        <div className='text-4xl font-bold'>Add product</div>
                        <div className="flex items-center justify-between gap-10">
                            <div className='text-zinc-500 text-lg'>Add product images</div>
                        </div>
                    </div>
                    <div className='grid grid-cols-1 lg:grid-cols-3'>
                        <div className='lg:col-span-2 mt-10'>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                <HandleImageUploadComponent image={img1} setImage={setImg1} isError={errors.tag === 'img1' ? errors.content : ''} />
                                <HandleImageUploadComponent image={img2} setImage={setImg2} isError={errors.tag === 'img2' ? errors.content : ''} />
                                <HandleImageUploadComponent image={img3} setImage={setImg3} isError={errors.tag === 'img3' ? errors.content : ''} />
                                <HandleImageUploadComponent image={img4} setImage={setImg4} isError={errors.tag === 'img4' ? errors.content : ''} />
                            </div>
                            <div className='grid grid-cols-1 lg:grid-cols-2 mt-5'>
                                <Formbutton onClick={AddProductInventory} loading={loading} title="Add Product" />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AddProductPage
