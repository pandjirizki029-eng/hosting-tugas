<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <title>Daftar Produk</title>
</head>
<body>

<div class="container">
    <h3>Daftar Produk</h3>

    <table border="1" cellspacing="0" cellpadding="5">
        <tr>
            <th>ID PRODUK</th>
            <th>NAMA PRODUK</th>
            <th>STOK</th>
            <th>HARGA</th> 
            <th>DESKRIPSI</th>
            <th>GAMBAR</th>
        </tr>

    @foreach ($products as $row)
        <tr>
            <td>{{ $row->id }}</td>
            <td>{{ $row->name }}</td>
            <td>{{ $row->stock }}</td>
            <td>{{ $row->price }}</td>
            <td>{{ $row->description }}</td>
            <td>{{ $row->image_url }}</td>
            
        </tr>
    @endforeach
</table>
    
</div>

</body>
</html>
